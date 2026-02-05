"use client";

import SideBar from "@/components/share/SideBar";
import React, { useState } from "react";
import { 
  FiPlus, FiSearch, FiFilter, FiDownload, 
  FiCheckCircle, FiXCircle, FiClock, FiActivity,
  FiHome, FiLayers, FiUsers, FiSettings, FiPieChart, FiLogOut, FiDatabase 
} from "react-icons/fi";

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");

  const geoData = {
    features: [
      { properties: { plot_id: "PLT-001", status: "available", size: "420 sqm", price: "2,000,000", date: "2026-02-01" } },
      { properties: { plot_id: "PLT-002", status: "sold", size: "390 sqm", price: "2,200,000", date: "2026-01-15" } },
      { properties: { plot_id: "PLT-003", status: "reserved", size: "410 sqm", price: "2,100,000", date: "2026-01-20" } },
    ],
  };

  const statusColors: any = {
    available: "bg-emerald-100 text-emerald-700 border-emerald-200",
    sold: "bg-rose-100 text-rose-700 border-rose-200",
    reserved: "bg-amber-100 text-amber-700 border-amber-200",
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-poppins text-slate-900">
      
    <SideBar
     />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-72">
        {/* STICKY HEADER */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-10 py-5 flex justify-between items-center sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Registry Dashboard</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Iringa Region • Real Estate</p>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition shadow-sm">
              <FiDownload /> Export
            </button>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition shadow-lg shadow-slate-900/10">
              <FiPlus /> Add New Plot
            </button>
          </div>
        </header>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-10 pb-4">
          <StatCard icon={<FiActivity className="text-[#2596be]" />} label="Total Plots" value="124" />
          <StatCard icon={<FiCheckCircle className="text-emerald-600" />} label="Available" value="84" sub="+12% MoM" />
          <StatCard icon={<FiXCircle className="text-rose-600" />} label="Sold" value="32" sub="TSZ 64M" />
          <StatCard icon={<FiClock className="text-amber-600" />} label="Reserved" value="8" />
        </div>

        {/* DATA TABLE SECTION */}
        <div className="p-10 pt-4">
          <div className="bg-white border border-slate-200 rounded-[24px] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div className="relative w-96">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search vouchers or plot IDs..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-[#2596be] transition uppercase tracking-widest">
                <FiFilter /> Advanced Filters
              </button>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                  <th className="px-8 py-5">Plot Reference</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Land Area</th>
                  <th className="px-8 py-5 text-right">Valuation (TZS)</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {geoData.features.map((plot, i) => (
                  <tr key={i} className="hover:bg-blue-50/20 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-800">{plot.properties.plot_id}</div>
                      <div className="text-[10px] text-slate-400 font-medium">Scanned: {plot.properties.date}</div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black border uppercase tracking-tighter ${statusColors[plot.properties.status]}`}>
                        {plot.properties.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-slate-500 text-sm font-semibold">{plot.properties.size}</td>
                    <td className="px-8 py-6 text-right font-mono font-bold text-slate-900 tracking-tighter text-base">
                      {plot.properties.price}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-slate-400 hover:text-[#2596be] transition-colors">
                        <FiSettings className="text-lg inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}



function StatCard({ icon, label, value, sub }: any) {
  return (
    <div className="bg-white p-7 rounded-[28px] border border-slate-200 shadow-sm hover:border-blue-200 transition-all group">
      <div className="flex items-center gap-4 mb-5">
        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">{icon}</div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
        {sub && <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md">{sub}</span>}
      </div>
    </div>
  );
}