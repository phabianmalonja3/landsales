"use client";
import React from "react";
import { MapContainer, TileLayer, Polygon, Popup, useMap } from "react-leaflet";


// Interface for the component props
interface MapInterfaceProps {
  plots: any[];
  onSelectPlot: (plot: any) => void; // Function to update the sidebar
}

const formatCoords = (coords: number[][][]) => {
  return coords[0].map(([lng, lat]) => [lat, lng] as [number, number]);
};

const FitBounds = ({ plots }: { plots: any[] }) => {
  const map = useMap();
  const allCoords = plots.flatMap((p) => formatCoords(p.coordinates));
  if (allCoords.length > 0) {
    map.fitBounds(allCoords as any, { padding: [50, 50] });
  }
  return null;
};

const MapInterface = ({ plots, onSelectPlot }: MapInterfaceProps) => {
  
  const handlePlotClick = (plot: any) => {
    // 1. Update the parent state to show details in the sidebar
    onSelectPlot(plot);
    
    // 2. Log for database prep (matching your voucher saving requirement)
    const payload = {
      plotNumber: plot.plotNumber,
      geometry: { type: "MultiPolygon", coordinates: plot.coordinates },
    };
    console.log("Plot selected for UI and potential DB save:", payload);
  };

  return (
    <MapContainer
      center={[-10.6865, 35.5745]}
      zoom={18}
      scrollWheelZoom
      className="w-full h-full z-10"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FitBounds plots={plots} />

      {plots.map((plot) => (
        <Polygon
          key={plot.plotNumber}
          positions={formatCoords(plot.coordinates)}
          pathOptions={{
            color: plot.sold ? "#ff4d4f" : "#2596be",
            fillColor: plot.sold ? "#ff4d4f55" : "#2596be55",
            weight: 2,
          }}
          eventHandlers={{
            click: () => handlePlotClick(plot),
            mouseover: (e) => {
              e.target.setStyle({ 
                fillColor: plot.sold ? "#ff4d4f88" : "#2596be88",
                weight: 3 
              });
            },
            mouseout: (e) => {
              e.target.setStyle({ 
                fillColor: plot.sold ? "#ff4d4f55" : "#2596be55",
                weight: 2 
              });
            },
          }}
        >
          <Popup>
            <div className="font-sans">
              <p className="font-black text-[#2596be]">Plot #{plot.plotNumber}</p>
              <p className="text-[10px] font-bold uppercase">
                {plot.sold ? "🔴 Sold Out" : "🟢 Click to Buy"}
              </p>
            </div>
          </Popup>
        </Polygon>
      ))}
    </MapContainer>
  );
};

export default MapInterface;