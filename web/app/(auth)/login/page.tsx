"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn } from "lucide-react";

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log("Login Submitted", formData);
      setIsSubmitting(false);
      alert("Login successful!");
      setFormData({ email: "", password: "" });
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden px-4">
      
      {/* 🔵 Animated SVG Background */}
      <motion.svg
        className="absolute w-[900px] h-[900px] opacity-30"
        viewBox="0 0 600 600"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2596be" />
            <stop offset="100%" stopColor="#6dd5ed" />
          </linearGradient>
        </defs>
        <path
          fill="url(#grad)"
          d="M300,520Q230,540,180,490Q130,440,90,380Q50,320,60,250Q70,180,130,150Q190,120,245,90Q300,60,350,95Q400,130,460,160Q520,190,530,250Q540,310,510,370Q480,430,430,470Q380,510,300,520Z"
        />
      </motion.svg>

      <motion.svg
        className="absolute w-[700px] h-[700px] opacity-20"
        viewBox="0 0 600 600"
        initial={{ rotate: 360 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <path
          fill="#2596be"
          d="M300,500Q220,520,170,460Q120,400,95,340Q70,280,90,210Q110,140,170,110Q230,80,300,100Q370,120,430,150Q490,180,500,240Q510,300,480,350Q450,400,410,450Q370,500,300,500Z"
        />
      </motion.svg>

      {/* 🧾 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-md w-full bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl p-8"
      >
        <h2 className="text-2xl font-black text-[#2596be] text-center mb-6">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2596be] focus:outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2596be] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#2596be] text-white font-black rounded-xl uppercase tracking-widest hover:bg-[#1f7fa0] transition-all active:scale-[0.97] flex items-center justify-center gap-2"
          >
            <LogIn size={18} />
            {isSubmitting ? "Logging In..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          Don't have an account?{" "}
          <a href="/register" className="text-[#2596be] font-semibold hover:underline">
            Register
          </a>
        </p>
      </motion.div>
    </div>
  );
}