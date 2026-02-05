"use client";

import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import { useEffect, useRef } from "react";
import L from "leaflet";

interface Props {
  geoJsonData: any;
  onSelectPlot: (plot: any) => void;
}

/* Fit map bounds once when data changes */
function FitBounds({ data }: { data: any }) {
  const map = useMap();

  useEffect(() => {
    if (!data?.features?.length) return;

    const layer = L.geoJSON(data);
    map.fitBounds(layer.getBounds(), { padding: [50, 50] });
  }, [data, map]);

  return null;
}

export default function MapInterface({ geoJsonData, onSelectPlot }: Props) {
  const geoJsonRef = useRef<L.GeoJSON | null>(null);

  /* Style polygons based on status */
  const styleFeature = (feature: any) => ({
    color:
      feature.properties.status === "sold"
        ? "#ff4d4f"
        : feature.properties.status === "reserved"
        ? "#f59e0b"
        : "#2596be",
    fillColor:
      feature.properties.status === "sold"
        ? "#ff4d4f"
        : feature.properties.status === "reserved"
        ? "#f59e0b"
        : "#2596be",
    fillOpacity: 0.35,
    weight: 2,
  });

  /* Event handlers for each polygon */
  const onEachFeature = (feature: any, layer: L.Layer) => {
    const props = feature.properties;

    // CLICK → Send selected plot to parent
    layer.on("click", () => {
      onSelectPlot(props);
      layer.openPopup(); // open popup on click
    });

    // BIND POPUP
    layer.bindPopup(`
      <div style="font-family:sans-serif">
        <p style="font-weight:900;color:#2596be">Plot #${props.plot_id}</p>
        <p style="font-size:11px;font-weight:bold;text-transform:uppercase">
          ${props.status === "sold" ? "🔴 Sold Out" : "🟢 Available"}
        </p>
      </div>
    `);

    // HOVER EFFECTS
    layer.on("mouseover", (e: any) => {
      e.target.setStyle({ weight: 3, fillOpacity: 0.7 });
    });
    layer.on("mouseout", (e: any) => {
      geoJsonRef.current?.resetStyle(e.target);
    });
  };

  return (
    <MapContainer
      center={[-7.863, 35.656]}
      zoom={18}
      scrollWheelZoom
      className="w-full h-full z-10"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds data={geoJsonData} />
      <GeoJSON
        data={geoJsonData}
        style={styleFeature}
        onEachFeature={onEachFeature}
        ref={geoJsonRef}
      />
    </MapContainer>
  );
}
