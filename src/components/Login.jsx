import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, User } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const FloatingInput = ({ label, type = "text", icon: Icon, value, onChange, error, name }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative mb-6">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 z-10
        ${error ? "text-red-500" : isFocused ? "text-orange-400" : "text-gray-500"}`}>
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
        className={`w-full bg-black/40 border rounded-xl py-4 pl-12 pr-4 text-white outline-none transition-all duration-300
          ${error ? "border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]" : "border-gray-800 focus:border-orange-400 focus:shadow-[0_0_15px_rgba(251,146,60,0.2)]"}`}
      />

      <label
        className={`absolute transition-all duration-300 pointer-events-none
          ${isFocused || value ? "-top-2.5 left-4 text-[10px] bg-orange-400 text-black px-2 py-0.5 rounded font-bold uppercase" : "top-1/2 -translate-y-1/2 left-12 text-sm text-gray-500"}`}
      >
        {label}
      </label>

      {error && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute -bottom-5 left-2 text-[10px] text-red-500 font-medium italic"
        >
          {error}
        </motion.span>
      )}
    </div>
  );
};

function LoginLoader() {
  const icons = [Mail, User, Lock];

  return (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
      <motion.div
        className="relative w-40 h-40"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
      >
        {icons.map((Icon, i) => {
          const angle = (i / icons.length) * Math.PI * 2;
          const radius = 60;

          return (
            <motion.div
              key={i}
              className="absolute text-orange-400"
              style={{
                left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                transform: "translate(-50%, -50%)",
              }}
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            >
              <Icon size={36} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`http://stadium-backend-8vd6.vercel.app/login`, {
        email: form.email,
        password: form.password,
      });

      if (res.data.register && res.data.auth) {
        localStorage.setItem("register", JSON.stringify(res.data.register));
        localStorage.setItem("token", res.data.auth);
      }
    setPopup({
  show: true,
  message: res.data.message || "Login successful",
  type: "success",
});

setTimeout(() => {
  navigate("/");
}, 2000);

    } catch (err) {
      setPopup({
        show: true,
        message: err.response?.data?.message || "Login failed",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
  if (popup.show) {
    const timer = setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 2500);
    return () => clearTimeout(timer);
  }
}, [popup]);

  if (showLoader) return <LoginLoader />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative font-sans">

{popup.show && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 flex items-center justify-center z-[300] bg-black/40"
  >
    <motion.div
      initial={{ y: -30, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -30, opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`bg-white rounded-xl shadow-xl max-w-xs w-full px-6 py-4 text-center`}
    >
      <div className="text-orange-400 font-bold text-lg mb-1">
        {popup.type === "success" ? "Success!" : "Error!"}
      </div>
      <div className="text-black font-medium">{popup.message}</div>
    </motion.div>
  </motion.div>
)}

      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-black via-gray-900 to-black/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      <motion.div
        className="relative z-10 w-full max-w-md p-10 bg-black/80 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-orange-400 text-center mb-8 uppercase tracking-wider">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <FloatingInput
            label="Email"
            type="email"
            icon={Mail}
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            name="email"
          />
          <FloatingInput
            label="Password"
            type="password"
            icon={Lock}
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            name="password"
          />

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(251,146,60,0.5)" }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold uppercase tracking-wide
              ${loading ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-orange-400 text-black hover:bg-orange-300"}`}
          >
            {loading ? "Logging in..." : "Login"} <ArrowRight size={20} />
          </motion.button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-orange-400 font-bold cursor-pointer hover:underline"
          >
            Register
          </Link>
        </div>
      </motion.div>
    </div>
  );
}  