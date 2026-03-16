import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  User,
  MessageSquare,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const [step, setStep] = useState("brand");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const patterns = {
    name: /^[A-Za-z\s]+$/,
    subject: /^[A-Za-z\s]+$/,
    message: /^[A-Za-z\s.,?]+$/,
    email: /^[A-Za-z0-9_@.]+$/,
  };

  // Initial animation steps
  useEffect(() => {
    const timer1 = setTimeout(() => setStep("welcome"), 2000);
    const timer2 = setTimeout(() => setStep("opening"), 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Auto hide success message after 2 seconds
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  // Auto hide error message after 2 seconds
  useEffect(() => {
    if (showError) {
      const timer = setTimeout(() => setShowError(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let pattern;

    if (name === "fullName") pattern = patterns.name;
    if (name === "subject") pattern = patterns.subject;
    if (name === "message") pattern = patterns.message;
    if (name === "email") pattern = patterns.email;

    if (value === "" || pattern.test(value)) {
      setForm((prev) => ({ ...prev, [name]: value }));
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.subject || !form.message) {
      setErrorMessage("Please fill all fields before submitting!");
      setShowError(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`http://stadium-backend-8vd6.vercel.app/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const result = await res.json();

      if (res.status === 409) {
        setErrorMessage("This email is already used to submit a contact.");
        setShowError(true);
      } else if (result.success) {
        setForm({ fullName: "", email: "", subject: "", message: "" });
        setShowSuccess(true);
      } else {
        setErrorMessage(result.message || "Error submitting form");
        setShowError(true);
      }
    } catch (err) {
      setErrorMessage("Server error. Check backend.");
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden font-sans">
      {/* Brand Animation */}
      <AnimatePresence>
        {step === "brand" && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <motion.h1 className="text-4xl md:text-7xl font-black text-orange-400 tracking-[0.3em] italic uppercase text-center">
              {"STAR SPORT CLUB".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome & Opening animation */}
      <AnimatePresence>
        {(step === "welcome" || step === "opening") && (
          <div className="fixed inset-0 z-[100] flex flex-col pointer-events-none">
            <motion.div
              initial={{ y: 0 }}
              animate={step === "opening" ? { y: "-100%" } : { y: 0 }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
              className="relative flex-1 bg-black overflow-hidden flex items-end justify-center"
            >
              <h2 className="text-7xl md:text-[12rem] font-black text-white leading-none mb-[-0.55em]">
                WELCOME
              </h2>
              <motion.div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-400 shadow-[0_0_15px_#fb923c]" />
            </motion.div>
            <motion.div
              initial={{ y: 0 }}
              animate={step === "opening" ? { y: "100%" } : { y: 0 }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
              className="relative flex-1 bg-black overflow-hidden flex items-start justify-center"
            >
              <h2 className="text-7xl md:text-[12rem] font-black text-white leading-none mt-[-0.55em]">
                WELCOME
              </h2>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative w-full h-screen flex items-center justify-center p-4">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50"
          >
            <source src="./src/assets/bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        {/* Contact Card */}
        <AnimatePresence>
          {step === "opening" && (
            <motion.div
              initial={{ scaleX: 0, scaleY: 0.01, opacity: 0 }}
              animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-black/80 backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden shadow-[0_0_60px_rgba(251,146,60,0.2)]"
            >
              {/* Left info panel */}
              <div className="p-8 md:p-12 bg-orange-400 text-black flex flex-col justify-center">
                <h3 className="text-5xl font-black italic uppercase leading-none mb-6">
                  Connect <br /> With Us.
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-black text-white p-3 rounded-2xl">
                      <Phone size={24} />
                    </div>
                    <p className="font-black text-lg">+92 314 6629301</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-black text-white p-3 rounded-2xl">
                      <Mail size={24} />
                    </div>
                    <p className="font-black text-lg">kinzabilal.9t@gmail.com</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-black text-white p-3 rounded-2xl">
                      <MapPin size={24} />
                    </div>
                    <p className="font-black text-lg">Star Sport Club, Gujranwala</p>
                  </div>
                </div>
              </div>

              {/* Right form panel */}
              <div className="p-8 md:p-12">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Full Name"
                      icon={User}
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      error={errors.fullName}
                    />
                    <InputField
                      label="Email Address"
                      icon={Mail}
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                    />
                  </div>
                  <InputField
                    label="Subject Topic"
                    icon={MessageSquare}
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    error={errors.subject}
                  />

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-orange-400 tracking-widest">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows="4"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-orange-400 transition-all"
                      placeholder="Write your query here..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-[10px]">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, backgroundColor: "#fb923c" }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-5 bg-orange-400 text-black font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 transition-colors ${
                      loading ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    {loading ? "Sending..." : "Send Message"} <Send size={20} />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Notification */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 50 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
              className="fixed bottom-10 right-10 z-[200] w-72 bg-black/90 backdrop-blur-lg rounded-3xl p-6 flex items-center gap-4 shadow-lg border border-orange-400"
            >
              <div className="w-12 h-12 rounded-full border-2 border-orange-400 flex items-center justify-center">
                <Activity size={24} className="text-orange-400" />
              </div>
              <div className="flex flex-col">
                <motion.h4
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className="text-white font-bold text-lg"
                >
                  Message Sent!
                </motion.h4>
                <p className="text-white/80 text-sm">
                  Your message has been successfully submitted to the company.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Notification */}
        <AnimatePresence>
          {showError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
              className="fixed inset-0 z-[210] flex items-center justify-center"
            >
              <div className="bg-white rounded-3xl p-8 w-96 flex flex-col items-center shadow-lg border border-gray-300">
                <div className="text-6xl mb-4">😢</div>
                <motion.h4
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className="text-red-600 font-bold text-xl mb-2"
                >
                  Error
                </motion.h4>
                <p className="text-black text-center">{errorMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function InputField({ label, icon: Icon, value, onChange, name, error }) {
  return (
    <div className="w-full">
      <label className="text-[10px] font-bold uppercase text-orange-400 mb-2 block tracking-widest">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          name={name}
          value={value}
          onChange={onChange}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:border-orange-400 transition-all"
          placeholder={`Enter ${label}`}
        />
      </div>
      {error && <p className="text-red-500 text-[10px] mt-1">{error}</p>}
    </div>
  );
}