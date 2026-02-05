"use client";
import React, { useState, useEffect } from "react";
import { ChevronDown, User, Mail, Instagram, Twitter, Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from "next/navigation";

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const primaryColor = "#2596be"; // Your primary brand color
const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
    return null; // Do not render NavBar on admin/dashboard pages
  }

  return (
    <header className="w-full sticky top-0 z-50 font-sans">
      {/* 1. TOP BAR - Collapses on scroll */}
      <div 
  className={`w-full px-6 md:px-12 flex justify-between items-center transition-all duration-300 ease-in-out overflow-hidden ${
    isScrolled ? "h-0 opacity-0" : "h-9 opacity-100"
  }`}
  style={{ backgroundColor: primaryColor }} // Using #2596be as the background
>
  {/* Left Side: Contact Info */}
  <div className="flex items-center gap-4 text-[11px] font-bold tracking-wide text-white">
    <a href="mailto:info@rhinotech.co.tz" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
      <Mail size={12} className="text-white" />
      info@rhinotech.co.tz
    </a>
  </div>

  {/* Right Side: Currency & Socials */}
  <div className="flex items-center gap-4 text-[11px] font-bold text-white">
    <div className="flex gap-4 border-r border-white/20 pr-4 mr-1">
       <span className="text-white/90 uppercase tracking-tighter">Currency: 
         <b className="text-white ml-1">TZ TSH</b>
       </span>
    </div>
    <div className="flex gap-3 text-white">
      <Link href="#" className="hover:scale-110 transition-transform"><Instagram size={14} /></Link>
      <Link href="#" className="hover:scale-110 transition-transform"><Twitter size={14} /></Link>
      <Link href="#" className="hover:scale-110 transition-transform"><Linkedin size={14} /></Link>
    </div>
  </div>
</div>

      {/* 2. MAIN NAVIGATION */}
      <nav className={`flex justify-between items-center px-6 md:px-12 bg-white border-b border-zinc-100 transition-all duration-300 ${
        isScrolled ? "h-16 shadow-md" : "h-20"
      }`}>
        <div className="flex items-center gap-12">
          {/* Brand Logo */}
          <Link href="/" className="transition-all duration-300">
            <Image 
              src="/logo.png"
              alt="RhinoTech Logo" 
              width={isScrolled ? 110 : 130} 
              height={50}
              priority
              className="object-contain"
            />
          </Link>

          {/* Primary Navigation - Adapted with #2596be and Poppins Weights */}
          <div className="hidden lg:flex gap-8 text-[14px] text-zinc-700 capitalize">
  <Link href="/" className="hover:text-[#2596be] transition-colors font-semibold">Home</Link>
  <Link href="/projects" className="hover:text-[#2596be] transition-colors font-semibold">Projects</Link>

  <div className="group relative">
    <button className="flex items-center gap-1 hover:text-[#2596be] font-semibold transition-colors">
      Plots <ChevronDown size={14} className="mt-0.5 opacity-70 group-hover:rotate-180 transition-transform" />
    </button>
    {/* Dropdown for plot-related pages */}
    <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-b-xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border-t-2 border-[#2596be]">
      <Link href="/plots/available" className="block px-6 py-2 text-sm hover:bg-gray-50 hover:text-[#2596be]">Available Plots</Link>
      <Link href="/plots/sold" className="block px-6 py-2 text-sm hover:bg-gray-50 hover:text-[#2596be]">Sold Plots</Link>
      <Link href="/plots/map" className="block px-6 py-2 text-sm hover:bg-gray-50 hover:text-[#2596be]">Map View</Link>
    </div>
  </div>

  <Link href="/investors" className="hover:text-[#2596be] transition-colors font-semibold">Investors</Link>
  <Link href="/contact" className="hover:text-[#2596be] transition-colors font-semibold">Contact Us</Link>
</div>
        </div>
        
        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <Link href={"/login"} className="flex items-center gap-1.5 text-[14px] font-bold text-zinc-700 hover:text-[#2596be] transition-all px-3 py-2">
            <User size={18} strokeWidth={2} style={{ color: primaryColor }} /> Login
          </Link>
          
          <Link 
            href="/register" 
            className="hidden sm:flex items-center bg-zinc-900 text-white px-5 py-2.5 rounded-lg text-sm font-black uppercase tracking-widest hover:bg-[#2596be] transition-all active:scale-95 shadow-lg shadow-zinc-200"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}