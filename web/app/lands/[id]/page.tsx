"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Map } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    slug: "nyanda-katundu",
    title: "Nyanda Katundu (VETA)",
    totalPlots: 150,
    soldPlots: 45,
    availablePlots: 105,
    description: "A prime land opportunity near VETA campus, perfect for residential and commercial investments.",
  },
  {
    slug: "rufiji-highlands",
    title: "Rufiji Highlands",
    totalPlots: 80,
    soldPlots: 75,
    availablePlots: 5,
    description: "Scenic highlands with limited plots remaining, ideal for eco-tourism and high-end estates.",
  },
  {
    slug: "kibaha-industrial",
    title: "Kibaha Industrial",
    totalPlots: 200,
    soldPlots: 20,
    availablePlots: 180,
    description: "Industrial plots suitable for factories, warehouses, and logistics hubs in the growing Kibaha area.",
  },
  // Add more projects here if needed
];

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProjectsListPage({ params }: PageProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 3; // number of projects per page

  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Map size={20} className="text-[#2596be]" />
          <span className="text-xs font-black uppercase tracking-wider text-[#2596be]">
            Prime Investments
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
          All Projects
        </h1>
        <p className="text-gray-500 text-sm md:text-base">
          Browse through all available land projects and see investment opportunities.
        </p>
      </div>

      {/* Projects list */}
      <motion.div
        className="flex flex-col gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {currentProjects.map((project) => {
          const soldPercent = Math.round(
            ((project.totalPlots - project.availablePlots) / project.totalPlots) * 100
          );

          return (
            <div key={project.slug} className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 hover:shadow-lg transition flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-lg bg-[#2596be15] flex items-center justify-center text-[#2596be]">
                  <Map size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#2596be] transition-colors">
                  {project.title}
                </h2>
              </div>

              {/* Explore button */}
              <Link href={`/projects/${project.slug}`}>
                <button className="py-2 px-4 bg-[#2596be] mt-2 text-white font-bold text-xs rounded-lg hover:brightness-110 transition mb-3">
                  Explore
                </button>
              </Link>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4">{project.description}</p>

              {/* Stats */}
              <p className="text-xs text-gray-500 mb-3">
                Total Plots: <span className="font-semibold text-gray-800">{project.totalPlots}</span> | 
                Available: <span className="font-semibold text-[#2596be]">{project.availablePlots}</span>
              </p>

              {/* Progress bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-[#2596be]"
                  style={{ width: `${soldPercent}%` }}
                />
              </div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                Sold: {soldPercent}%
              </p>
            </div>
          );
        })}
      </motion.div>

      {/* Pagination */}
      <div className="flex justify-center gap-3 mt-8">
        <button
          onClick={goToPrev}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span className="px-3 py-2 rounded border border-gray-300 text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={goToNext}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}