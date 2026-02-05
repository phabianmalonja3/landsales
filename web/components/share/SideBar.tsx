import { aside } from 'framer-motion/client'
import React from 'react'
import { FiCheckCircle, FiDatabase, FiHome, FiLayers, FiLogOut, FiPieChart, FiSettings, FiUsers } from 'react-icons/fi'

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${active ? 'bg-[#2596be] text-white' : 'text-slate-400 hover:text-white hover:bg-[#2596be]'}`}>
      <span className="text-lg">{icon}</span>
      <span className="text-sm">{label}</span>
    </div>
  )
}

export default function SideBar() {
  return (
    <>
      <aside className="w-72 bg-wh text-slate-300 flex flex-col fixed h-full shadow-2xl z-20">
            <div className="p-8">
              <div className="flex items-center gap-3 text-white mb-10">
                <div className="bg-[#2596be] p-2.5 rounded-xl shadow-lg shadow-blue-900/20">
                  <FiLayers className="text-xl" />
                </div>
                <span className="text-xl font-bold tracking-tight">PlotMaster</span>
              </div>
    
              <nav className="space-y-2">
                <SidebarItem icon={<FiPieChart />} label="Overview" active  />
                <SidebarItem icon={<FiHome />} label="Inventory" />
                <SidebarItem icon={<FiCheckCircle />} label="Vouchers" />
                <SidebarItem icon={<FiUsers />} label="Clients" />
                <div className="pt-4 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">System</div>
                <SidebarItem icon={<FiSettings />} label="Settings" />
              </nav>
            </div>
    
            {/* Database Health Section */}
            <div className="mt-auto p-6">
              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <FiDatabase className="text-[#2596be] text-xs" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Storage Security</p>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Anti-Duplicate Active
                </div>
              </div>
              <button className="flex items-center gap-3 mt-6 text-slate-400 hover:text-white transition-all w-full px-4 py-2 hover:bg-slate-800 rounded-lg text-sm">
                <FiLogOut /> <span>Sign Out</span>
              </button>
            </div>
          </aside>
  
    </>
    )
}
