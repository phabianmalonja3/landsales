"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";

export default function RegisterForm() {
  const [bubbles, setBubbles] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Generate random bubbles ONLY on client
  useEffect(() => {
    const generated = [...Array(12)].map(() => ({
      cx: Math.random() * 800,
      cy: Math.random() * 600,
      r: 20 + Math.random() * 40,
      duration: 6 + Math.random() * 5,
    }));
    setBubbles(generated);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Registration successful!");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden px-4">
      
      {/* 🫧 Animated Bubbles */}
      <svg className="absolute w-full h-full">
        {bubbles.map((b, i) => (
          <motion.circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill="#2596be"
            opacity={0.08}
            animate={{ y: [0, -50, 0], x: [0, 30, 0] }}
            transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* 🧾 Card */}
      <div className="relative z-10 max-w-md w-full bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl p-8">
        <h2 className="text-lg font-black text-[#2596be] text-center mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input icon={<User size={20} />} name="name" placeholder="Full Name" onChange={handleChange} />
          <Input icon={<Mail size={20} />} name="email" type="email" placeholder="Email Address" onChange={handleChange} />
          <Input icon={<Lock size={20} />} name="password" type="password" placeholder="Password" onChange={handleChange} />
          <Input icon={<Lock size={20} />} name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

          <button className="w-full py-2 bg-[#2596be] text-white font-black rounded-xl">
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Input({ icon, ...props }: any) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-3 text-gray-400">{icon}</div>
      <input
        {...props}
        required
        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2596be] focus:outline-none"
      />
    </div>
  );
}