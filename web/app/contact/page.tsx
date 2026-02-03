"use client";
import React, { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Send form data to backend or email service
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-16 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <h1 className="text-3xl font-black text-zinc-900 mb-4">Contact RhinoTech</h1>
        <p className="text-gray-500 mb-8">
          Have questions about plots or investments? Reach out to us and we’ll get back to you shortly.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <MapPin className="text-[#2596be]" />
              <p className="text-gray-700">Plot Office, Dar es Salaam, Tanzania</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-[#2596be]" />
              <p className="text-gray-700">info@rhinotech.co.tz</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-[#2596be]" />
              <p className="text-gray-700">+255 712 345 678</p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2596be]"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2596be]"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2596be]"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-[#2596be] text-white font-black rounded-xl uppercase tracking-widest hover:bg-[#1f7fa0] transition-all active:scale-[0.98]"
            >
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}