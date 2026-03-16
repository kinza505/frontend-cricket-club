import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { User, Mail, Phone, Lock, ChevronDown } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import bgVideo from "../assets/bg.mp4";

const Popup = ({ type, message, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
    <motion.div
      initial={{ y: -30, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -30, opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`bg-white rounded-xl shadow-xl max-w-xs w-full px-6 py-4 text-center border-2
        ${type === "success" ? "border-orange-400" : "border-red-500"}`}
    >
      <div className={`font-bold text-lg mb-1 ${type === "success" ? "text-orange-400" : "text-red-500"}`}>
        {type === "success" ? "Success!" : "Error!"}
      </div>
      <div className="text-black font-medium">{message}</div>
    </motion.div>
  </div>
);

const FloatingInput = ({ label, type = "text", icon: Icon, value, onChange, name, error }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative mb-6">
      <div
        className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 ${
          error ? "text-red-500" : isFocused ? "text-orange-400" : "text-gray-500"
        }`}
      >
        <Icon size={18} />
      </div>

      <input
        type={type}
        name={name}
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={onChange}
        autoComplete="off"
        className={`w-full bg-black/40 border rounded-xl py-4 pl-12 pr-4 text-white outline-none transition-all duration-300 ${
          error ? "border-red-500" : "border-gray-800 focus:border-orange-400"
        }`}
      />

      <label
        className={`absolute transition-all duration-300 pointer-events-none ${
          isFocused || value
            ? "-top-2.5 left-4 text-[10px] bg-orange-500 text-black px-2 py-0.5 rounded font-bold uppercase"
            : "top-1/2 -translate-y-1/2 left-12 text-sm text-gray-500"
        }`}
      >
        {label}
      </label>

      {error && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute -bottom-5 left-2 text-[10px] text-red-500 italic"
        >
          {error}
        </motion.span>
      )}
    </div>
  );
};

export default function RegistrationPage() {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Popup state with timer
  const [popup, setPopup] = useState({ show: false, type: "", message: "" });

  useEffect(() => {
    const auth = localStorage.getItem("register");
    if (auth) navigate("/");
  }, [navigate]);

  useEffect(() => {
    if (popup.show) {
      const timer = setTimeout(() => setPopup({ show: false, type: "", message: "" }), 2500);
      return () => clearTimeout(timer);
    }
  }, [popup.show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "fullName") {
      if (!/^[a-zA-Z\s]*$/.test(value)) return;
      if (value.length > 0) newValue = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    }
    if (name === "email") {
      newValue = value.toLowerCase();
      if (!/^[a-z0-9.@_]*$/.test(newValue)) return;
    }
    if (name === "phone") {
      if (!/^[0-9]*$/.test(value)) return;
    }

    setForm((prev) => ({ ...prev, [name]: newValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name required";
    if (!form.email.trim()) newErrors.email = "Email required";
    if (!form.phone.trim()) newErrors.phone = "Phone required";
    if (!form.password || form.password.length < 6) newErrors.password = "Password min 6 chars";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setPopup({ show: true, type: "error", message: "Please fill all fields correctly." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`http://stadium-backend-8vd6.vercel.app/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await res.json();

      if (res.ok && result.auth) {
        localStorage.setItem("register", JSON.stringify(result.user));
        localStorage.setItem("token", result.auth);

        setPopup({ show: true, type: "success", message: "Registration successful! Redirecting..." });

        // redirect after popup hides
        setTimeout(() => navigate("/login"), 2500);
      } else {
        setPopup({ show: true, type: "error", message: result.message || "Registration failed." });
      }
    } catch (error) {
      setPopup({ show: true, type: "error", message: "Server error." });
    } finally {
      setLoading(false);
    }
  };

  const arrowOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <>
      {popup.show && <Popup type={popup.type} message={popup.message} />}

      <div ref={containerRef} className="bg-black min-h-[180vh] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50">
            <source src={bgVideo} type="video/mp4" />
          </video>

          <motion.div
            style={{ opacity: arrowOpacity }}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-orange-500"
          >
            <span className="text-xs tracking-widest uppercase mb-2">Scroll Down</span>
            <ChevronDown size={30} />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-6 pb-24 -mt-[35vh]">
          <form onSubmit={handleRegister}>
            <FloatingInput label="Full Name" name="fullName" icon={User} value={form.fullName} onChange={handleChange} error={errors.fullName} />
            <FloatingInput label="Email" name="email" icon={Mail} value={form.email} onChange={handleChange} error={errors.email} />
            <FloatingInput label="Phone" name="phone" icon={Phone} value={form.phone} onChange={handleChange} error={errors.phone} />
            <FloatingInput label="Password" type="password" name="password" icon={Lock} value={form.password} onChange={handleChange} error={errors.password} />
            <button disabled={loading} type="submit" className="w-full py-5 rounded-2xl bg-orange-500 font-black mt-4">
              {loading ? "Processing..." : "Create Account"}
            </button>
          </form>
          <div className="mt-6 text-center text-gray-400">
            Already a member? <Link to="/login" className="text-orange-500">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
}