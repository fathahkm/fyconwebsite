import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DualDeliveryModel } from "@/components/DualDeliveryModel";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#0F172A] selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <Hero />
      <DualDeliveryModel />
    </main>
  );
}
