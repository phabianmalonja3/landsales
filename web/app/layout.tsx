import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // 1. Change to Poppins
import "./globals.css";
import Navbar from "@/components/share/NavBar";
import "leaflet/dist/leaflet.css";


// 2. Configure Poppins with the weights you requested



const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-poppins", // Must match the CSS variable above
});
export const metadata: Metadata = {
  title: "RhinoTech | Lightning-Fast Web Solutions",
  description: "Tanzania's leading software and hosting provider.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased  text-zinc-900`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}