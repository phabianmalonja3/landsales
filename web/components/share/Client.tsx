"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ClientProps {
  clients?: { name: string; logo: string; description?: string }[];
}

export default function Client({ clients }: ClientProps) {
  const defaultClients = [
    { name: "RhinoTech Ltd", logo: "/logos/rhino.svg", description: "Technology Partner" },
    { name: "BlueSky Inc", logo: "/logos/bluesky.svg", description: "Real Estate Client" },
    { name: "Alpha Solutions", logo: "/logos/alpha.svg", description: "Corporate Client" },
    { name: "Delta Corp m", logo: "/logos/delta.svg", description: "Startup Client" },
    { name: "Delta Corp y", logo: "/logos/delta.svg", description: "Startup Client" },
    { name: "Delta Corp z", logo: "/logos/delta.svg", description: "Startup Client" }
  ];

  const clientList = clients || defaultClients;

  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-black text-[#2596be] text-center mb-12"
        >
          Our Valued Clients
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {clientList.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <Image
                src={client.logo}
                alt={client.name}
                fill
                className="w-24 h-24 object-contain mb-4"
              />
              <h3 className="font-bold text-lg text-zinc-900 mb-1">{client.name}</h3>
              {client.description && (
                <p className="text-gray-500 text-sm text-center">{client.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}