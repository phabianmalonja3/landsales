"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, LayoutGrid, Map as MapIcon } from "lucide-react";
import Link from "next/link";

interface CouncilCardProps {
  title: string;
  totalPlots: number;
  availablePlots: number;
  totalProjects: number;
  slug: string;
  avatarColor?: string;
}

export default function CouncilCard({
  title,
  totalPlots,
  availablePlots,
  totalProjects,
  slug,
  avatarColor = "bg-orange-500"
}: CouncilCardProps) {
  const primaryColor = "#2596be";
  const firstLetter = title.split(" ").pop()?.charAt(0) || "H";
  const soldPlots = totalPlots - availablePlots;

  const [view] = useState<"available" | "sold">("available");

  return (
    <Link href={`/lands/${slug}`}>
      <motion.div
        initial="rest"
        whileHover="hover"
        animate="rest"
        whileTap={{ scale: 0.98 }}
        variants={{
          rest: {
            y: 0,
            boxShadow: "0 2px 6px rgba(0,0,0,0.06)"
          },
          hover: {
            y: -6,
            boxShadow: "0 12px 28px rgba(0,0,0,0.12)"
          }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-100 transition-all cursor-pointer group"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            {/* Animated Avatar */}
            <motion.div
              variants={{
                rest: { scale: 1, rotate: 0 },
                hover: { scale: 1.12, rotate: 8 }
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className={`w-14 h-14 rounded-full ${avatarColor} flex items-center justify-center text-white text-2xl font-bold`}
            >
              {firstLetter}
            </motion.div>

            <h3 className="text-[17px] font-bold text-gray-800">{title}</h3>
          </div>

          <motion.div variants={{ rest: { x: 0 }, hover: { x: 5 } }}>
            <ChevronRight style={{ color: primaryColor }} className="w-6 h-6" />
          </motion.div>
        </div>

        <div className="h-[1px] w-full bg-gray-100 mb-5" />

        {/* Stats */}
        <div className="flex items-center">
          {/* Projects */}
          <div className="flex items-center gap-2 flex-1 pr-4">
            <LayoutGrid className="text-gray-400 w-5 h-5" />
            <span className="text-[13px] text-gray-500 font-medium">
              Projects
            </span>
            <span
              className="text-[15px] font-bold ml-auto"
              style={{ color: primaryColor }}
            >
              {totalProjects}
            </span>
          </div>

          <div className="w-[1px] h-8 bg-gray-100 mx-2" />

          {/* Plots */}
          <div className="flex items-center gap-2 flex-1 pl-4">
            <MapIcon className="text-gray-400 w-5 h-5" />
            <span className="text-[13px] text-gray-500 font-medium">
              {view === "available" ? "Available Plots" : "Sold Plots"}
            </span>
            <motion.span
              key={view}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[15px] font-bold ml-auto"
              style={{ color: primaryColor }}
            >
              {view === "available" ? availablePlots : soldPlots}
            </motion.span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}