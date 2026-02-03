"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ShieldAlert, LogIn, MapPin, Tag, Maximize, X, ArrowLeft, Filter, Layers } from "lucide-react";

const MapWithNoSSR = dynamic(() => import("@/components/share/MapInterface"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-zinc-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#2596be] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-[#2596be] font-black uppercase tracking-widest text-xs">Initializing Map...</p>
      </div>
    </div>
  ),
});


// ... (plots array remains the same as your previous code)

export default function ProjectMapPage() {
  const plots = [

  { plotNumber: 1, sold: false, coordinates: [[[35.574418, -10.686955], [35.573992, -10.686366], [35.574582, -10.685941], [35.574983, -10.686490], [35.574974, -10.686555], [35.574418, -10.686955]]] },

  { plotNumber: 2, sold: true, coordinates: [[[35.574983, -10.686490], [35.574582, -10.685941], [35.575172, -10.685515], [35.575573, -10.686065], [35.574983, -10.686490]]] },

  { plotNumber: 3, sold: false, coordinates: [[[35.575573, -10.686065], [35.575172, -10.685515], [35.575762, -10.685089], [35.576163, -10.685639], [35.575573, -10.686065]]] },

  { plotNumber: 4, sold: false, coordinates: [[[35.574418, -10.686955], [35.574820, -10.687505], [35.574230, -10.687931], [35.573829, -10.687381], [35.574418, -10.686955]]] },

  { plotNumber: 5, sold: true, coordinates: [[[35.574983, -10.686490], [35.575385, -10.687040], [35.574795, -10.687466], [35.574394, -10.686916], [35.574983, -10.686490]]] },

  { plotNumber: 6, sold: false, coordinates: [[[35.575573, -10.686065], [35.575975, -10.686615], [35.575385, -10.687041], [35.574984, -10.686491], [35.575573, -10.686065]]] },

  { plotNumber: 7, sold: false, coordinates: [[[35.576163, -10.685639], [35.576565, -10.686189], [35.575975, -10.686615], [35.575574, -10.686065], [35.576163, -10.685639]]] },

  { plotNumber: 8, sold: true, coordinates: [[[35.573829, -10.687381], [35.573427, -10.686831], [35.574017, -10.686405], [35.574418, -10.686955], [35.573829, -10.687381]]] },

  { plotNumber: 9, sold: false, coordinates: [[[35.576163, -10.685639], [35.575762, -10.685089], [35.576352, -10.684663], [35.576753, -10.685213], [35.576163, -10.685639]]] },

  { plotNumber: 10, sold: false, coordinates: [[[35.576753, -10.685213], [35.576352, -10.684663], [35.576942, -10.684237], [35.577343, -10.684787], [35.576753, -10.685213]]] }

];


  const [selectedPlot, setSelectedPlot] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  return (
    <main className="flex h-screen w-full overflow-hidden bg-white relative">
      
      {/* 1. TOP FLOATING CONTROLS (As seen in your screenshot) */}
      <div className="absolute top-6 ml-3  z-[1000] flex items-center gap-3">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 ml-14 bg-white px-4 py-2.5 rounded-lg shadow-md border border-gray-100 hover:bg-gray-50 transition-all group"
        >
          <ArrowLeft size={18} className="text-[#2596be] group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-[#2596be] text-sm">Back</span>
        </button>

        <button className="p-2.5 bg-white rounded-lg shadow-md border border-gray-100 text-[#2596be] hover:bg-gray-50">
          <Filter size={20} />
        </button>
      </div>

      {/* 2. LAYER CONTROL (Top Right) */}
      <div className="absolute top-6 right-6 z-[1000]">
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-md border border-gray-100">
          <Layers size={18} className="text-zinc-600" />
          <span className="text-xs font-bold text-zinc-800">OpenStreetMap</span>
          <div className="w-px h-4 bg-gray-200 mx-1" />
          <button className="text-[10px] text-zinc-400 font-black">▼</button>
        </div>
        <div className="p-6 border-b border-gray-100 mt-4 bg-white">
  <div className="flex items-center gap-4 ">
    <div className="flex items-center gap-2">
      <span className="w-4 h-4 rounded-full bg-red-500 border border-gray-300"></span>
      <span className="text-[10px] font-bold text-gray-500 uppercase">Sold</span>
    </div>
    <div className="flex items-center gap-2">
      <span className="w-4 h-4 rounded-full bg-blue-500 border border-gray-300"></span>
      <span className="text-[10px] font-bold text-gray-500 uppercase">Available</span>
    </div>
  </div>
</div>

      </div>
      

      {/* Overlay when sidebar is open */}
      {selectedPlot && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[1010]" 
          onClick={() => setSelectedPlot(null)} 
        />
      )}

 <div
  className={`fixed top-0 left-0 h-full w-96 bg-white shadow-2xl z-[1020] transform transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
    ${selectedPlot ? "translate-x-0" : "-translate-x-full"}`}
>
  {/* HEADER */}
  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
    <div>
      <h1 className="font-bold text-zinc-900 text-2xl tracking-tight">
        Rhino<span className="text-[#2596be]">Tech</span>
      </h1>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
        Plot Selection
      </p>
    </div>
    <button
      onClick={() => setSelectedPlot(null)}
      className="p-2 rounded-full hover:bg-gray-100 text-zinc-400 hover:text-zinc-900 transition-colors"
    >
      <X size={20} />
    </button>
  </div>

  {/* CONTENT */}
  <div className="flex-1 overflow-y-auto p-6">
    {selectedPlot ? (
      <div className="space-y-6">
        {/* ASSET REFERENCE */}
        <div className="p-5 bg-[#2596be08] rounded-2xl border border-[#2596be20]">
          <p className="text-xs font-semibold text-[#2596be] uppercase tracking-widest mb-1">
            Asset Reference
          </p>
          <h2 className="text-2xl font-bold text-zinc-900 italic">
            Plot #{selectedPlot.plotNumber}
          </h2>
        </div>

        {/* AREA & STATUS */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-2xl flex flex-col gap-1">
            <Maximize size={16} className="text-gray-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Total Area
            </span>
            <p className="font-bold text-zinc-800">{selectedPlot.size || "400 sqm"}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl flex flex-col gap-1">
            <Tag size={16} className="text-gray-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Market Status
            </span>
            <p className={`font-bold ${selectedPlot.sold ? 'text-red-500' : 'text-blue-500'}`}>
              {selectedPlot.sold ? "SOLD" : "AVAILABLE"}
            </p>
          </div>
        </div>

        {/* VALUATION */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">
            Valuation
          </p>
          <p className="text-2xl font-bold text-[#2596be]">
            TSH {selectedPlot.price || "2,000,000"}
          </p>
        </div>

        {/* PURCHASE BUTTON */}
        <div className="pt-6 border-t border-gray-100">
          {!isLoggedIn ? (
            <button className="w-full py-3 bg-zinc-900 text-white rounded-xl font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#2596be] transition-all">
              <LogIn size={18} /> Sign In to Pay
            </button>
          ) : (
            <button
              disabled={selectedPlot.sold}
              className={`w-full py-3 rounded-xl font-bold text-sm uppercase tracking-widest transition-all ${
                selectedPlot.sold
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#2596be] text-white shadow-lg hover:brightness-110 active:scale-[0.98]'
              }`}
            >
              {selectedPlot.sold ? "Asset Unavailable" : "Initiate Purchase"}
            </button>
          )}
        </div>
      </div>
    ) : (
      <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
        <MapPin className="text-gray-300" size={36} />
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide leading-loose">
          Select a plot on the map to view detailed data
        </p>
      </div>
    )}
  </div>
</div>
      {/* RIGHT: MAP AREA */}
      <div className="flex-1 relative z-10">
        <MapWithNoSSR plots={plots} onSelectPlot={setSelectedPlot} />
        
      </div>
      
    </main>
  );
}