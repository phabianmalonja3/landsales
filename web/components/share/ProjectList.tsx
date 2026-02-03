"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import CouncilCard from "./ProjectCard";

export default function ProjectsSection() {
  const primaryColor = "#2596be";
  const [view, setView] = useState<"available" | "sold">("available");

  const projects = [
    {
      slug: "rufiji-district",
      title: "Halmashauri ya Wilaya Rufiji",
      totalProjects: 1,
      totalPlots: 484,
      availablePlots: 120,
      color: "bg-orange-500",
    },
    {
      slug: "songea-district",
      title: "Halmashauri ya Wilaya Songea",
      totalProjects: 2,
      totalPlots: 204,
      availablePlots: 50,
      color: "bg-lime-500",
    },
    {
      slug: "morogoro-municipal",
      title: "Halmashauri ya Manispaa Morogoro",
      totalProjects: 2,
      totalPlots: 125,
      availablePlots: 20,
      color: "bg-purple-600",
    },
    {
      slug: "ileje-district",
      title: "Halmashauri ya Wilaya Ileje",
      totalProjects: 1,
      totalPlots: 29,
      availablePlots: 4,
      color: "bg-indigo-900",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 bg-white font-sans">
      {/* Header */}
      <div className="mb-6 text-center">
        <span
          className="text-[10px] font-black uppercase tracking-[0.2em]"
          style={{ color: primaryColor }}
        >
          Tanzania Mainland
        </span>
        <h2 className="text-3xl md:text-4xl font-black mt-2">
          Land <span style={{ color: primaryColor }}>Opportunities</span>
        </h2>
        <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
          Browse verified listings from various Councils.
        </p>
      </div>

      {/* 🧙 Wizard Toggle BELOW HEADER */}
      <div className="flex justify-center mb-10">
        <div className="relative flex bg-gray-100 rounded-full p-1 w-64 text-sm font-semibold">
          <motion.div
            layout
            className="absolute top-1 bottom-1 w-1/2 rounded-full"
            style={{ backgroundColor: primaryColor }}
            animate={{ x: view === "available" ? "0%" : "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          />
          <button
            onClick={() => setView("available")}
            className={`flex-1 z-10 py-1 ${
              view === "available" ? "text-white" : "text-gray-500"
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setView("sold")}
            className={`flex-1 z-10 py-1 ${
              view === "sold" ? "text-white" : "text-gray-500"
            }`}
          >
            Sold
          </button>
        </div>
      </div>

      {/* Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {projects.map((project, index) => (
          <CouncilCard
            key={index}
            title={project.title}
            totalPlots={project.totalPlots}
            totalProjects={project.totalProjects}
            availablePlots={project.availablePlots}
            slug={project.slug}
            avatarColor={project.color}
            view={view}   // 👈 PASS STATE
          />
        ))}
      </motion.div>
    </section>
  );
}