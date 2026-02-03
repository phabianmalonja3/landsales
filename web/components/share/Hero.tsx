"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { motion } from 'framer-motion';

const banners = [
  {
    title: "Fast & Secure Land Solutions",
    subtitle: "Buy verified land with digital boundaries and legal protection.",
    image: "/banner.jpg",
  },
  {
    title: "Verified Land Opportunities",
    subtitle: "Explore plots with legal protection for Tanzania Mainland.",
    image: "/banner1.jpg",
  },
  {
    title: "Your Trusted Land Registry",
    subtitle: "Safe, reliable, and modern land buying experience.",
    image: "/banner2.jpg",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const primaryColor = "#2596be";

  // GSAP slide animation
  useEffect(() => {
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        x: `-${current * 100}%`,
        duration: 0.8,
        ease: "power3.inOut",
      });
    }
  }, [current]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full relative overflow-hidden h-[500px] md:h-[650px] bg-gray-900">
      {/* Slider */}
      <div
        className="flex h-full"
        ref={sliderRef}
        style={{ width: `${banners.length * 100}%` }}
      >
        {banners.map((banner, idx) => (
          <div key={idx} className="w-full flex-shrink-0 relative h-full">
            {/* Optimized Image */}
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              priority={idx === 0}
              // quality={90} // Increased quality
              className="object-cover object-center"
              // sizes="100vw"
            />
            
            {/* Gradient Overlay for better clarity */}
            <div className="absolute inset-0  flex items-center">
              <div className="container mx-auto px-6 md:px-12">
                <div className="max-w-2xl text-white">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={current === idx ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 }}
                  >
                    <span 
                       className="inline-block px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest mb-4 bg-white/10 backdrop-blur-md"
                       style={{ color: primaryColor }}
                    >
                      Official Registry
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                      {banner.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 font-medium">
                      {banner.subtitle}
                    </p>
                    <button 
                      style={{ backgroundColor: primaryColor }}
                      className="px-8 py-4 rounded-lg font-bold hover:brightness-110 transition-all shadow-lg"
                    >
                      Explore Plots
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex items-center gap-4 z-10">
        <div className="flex gap-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className="transition-all duration-300 rounded-full"
              style={{ 
                width: current === idx ? '32px' : '8px', 
                height: '8px',
                backgroundColor: current === idx ? primaryColor : 'rgba(255,255,255,0.5)'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;