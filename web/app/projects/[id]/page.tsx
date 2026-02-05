"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Transition } from "@headlessui/react"; // optional for smooth drawer animation

const MapWithNoSSR = dynamic(() => import("@/components/share/MapInterface"), {
  ssr: false,
});

export default function PlotOverviewPage() {
  const [selectedPlot, setSelectedPlot] = useState<any>(null);

 

  const geoJson = { type: "FeatureCollection", features: [ { type: "Feature", properties: { plot_id: 1, status: "available", size: "420 sqm", price: "2,000,000" }, geometry: { type: "Polygon", coordinates: [[[35.6558,-7.8631],[35.6563,-7.8632],[35.6561,-7.8628],[35.6557,-7.8629],[35.6558,-7.8631]]] } }, { type: "Feature", properties: { plot_id: 2, status: "sold", size: "390 sqm", price: "2,200,000" }, geometry: { type: "Polygon", coordinates: [[[35.6564,-7.8630],[35.6569,-7.8632],[35.6568,-7.8627],[35.6563,-7.8626],[35.6564,-7.8630]]] } }, { type: "Feature", properties: { plot_id: 3, status: "reserved", size: "410 sqm", price: "2,100,000" }, geometry: { type: "Polygon", coordinates: [[[35.6570,-7.8631],[35.6575,-7.8631],[35.6576,-7.8627],[35.6571,-7.8626],[35.6570,-7.8631]]] } }, { type: "Feature", properties: { plot_id: 4, status: "available", size: "450 sqm", price: "2,300,000" }, geometry: { type: "Polygon", coordinates: [[[35.6559,-7.8626],[35.6564,-7.8627],[35.6563,-7.8623],[35.6560,-7.8622],[35.6559,-7.8626]]] } }, { type: "Feature", properties: { plot_id: 5, status: "sold", size: "380 sqm", price: "1,900,000" }, geometry: { type: "Polygon", coordinates: [[[35.6565,-7.8626],[35.6570,-7.8627],[35.6569,-7.8623],[35.6566,-7.8622],[35.6565,-7.8626]]] } }, { type: "Feature", properties: { plot_id: 6, status: "available", size: "500 sqm", price: "2,600,000" }, geometry: { type: "Polygon", coordinates: [[[35.6572,-7.8626],[35.6577,-7.8625],[35.6576,-7.8621],[35.6573,-7.8622],[35.6572,-7.8626]]] } }, { type: "Feature", properties: { plot_id: 7, status: "reserved", size: "430 sqm", price: "2,250,000" }, geometry: { type: "Polygon", coordinates: [[[35.6558,-7.8620],[35.6562,-7.8621],[35.6563,-7.8617],[35.6559,-7.8616],[35.6558,-7.8620]]] } }, { type: "Feature", properties: { plot_id: 8, status: "available", size: "410 sqm", price: "2,150,000" }, geometry: { type: "Polygon", coordinates: [[[35.6564,-7.8620],[35.6568,-7.8621],[35.6567,-7.8617],[35.6565,-7.8616],[35.6564,-7.8620]]] } }, { type: "Feature", properties: { plot_id: 9, status: "sold", size: "370 sqm", price: "1,850,000" }, geometry: { type: "Polygon", coordinates: [[[35.6570,-7.8620],[35.6574,-7.8621],[35.6575,-7.8617],[35.6572,-7.8616],[35.6570,-7.8620]]] } }, { type: "Feature", properties: { plot_id: 10, status: "available", size: "480 sqm", price: "2,500,000" }, geometry: { type: "Polygon", coordinates: [[[35.6578,-7.8620],[35.6583,-7.8621],[35.6582,-7.8616],[35.6579,-7.8615],[35.6578,-7.8620]]] } } ] };
  return (
    <div className="flex h-screen relative">
      {/* MAP */}
      <div className="flex-1">
        <MapWithNoSSR geoJsonData={geoJson} onSelectPlot={setSelectedPlot} />
      </div>

      {/* SLIDE-IN DRAWER */}
     <Transition
  show={!!selectedPlot}
  as="div"   // <--- Render as a div instead of Fragment
  className="fixed top-0 right-0 w-80 h-full z-50"
>
  <Transition.Child
    as="div"   // <--- Important for props like className
    enter="transition transform duration-300"
    enterFrom="translate-x-full"
    enterTo="translate-x-0"
    leave="transition transform duration-300"
    leaveFrom="translate-x-0"
    leaveTo="translate-x-full"
  >
    {selectedPlot && (
      <div className="bg-white h-full shadow-xl overflow-y-auto">
        <div className="p-5">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Plot #{selectedPlot.plot_id}</h2>
            <button
              onClick={() => setSelectedPlot(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2">
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={
                  selectedPlot.status === "sold"
                    ? "text-red-600 font-bold"
                    : selectedPlot.status === "reserved"
                    ? "text-yellow-600 font-bold"
                    : "text-green-600 font-bold"
                }
              >
                {selectedPlot.status}
              </span>
            </p>
            <p><strong>Size:</strong> {selectedPlot.size}</p>
            <p><strong>Price:</strong> TSH {selectedPlot.price}</p>
          </div>

          {selectedPlot.status === "available" && (
            <button className="mt-5 w-full bg-[#2596be] text-white py-2 rounded-lg hover:bg-[#1e7cae] transition">
              Sign & Buy Plot
            </button>
          )}
        </div>
      </div>
    )}
  </Transition.Child>
</Transition>

    </div>
  );
}
