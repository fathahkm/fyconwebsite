import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";
// Preserved for future digital products reactivation:
// import { DualDeliveryModel } from "@/components/DualDeliveryModel";
// import { DigitalProducts } from "@/components/DigitalProducts";
import { TailoredSoftware } from "@/components/TailoredSoftware";
import { HowWeWork } from "@/components/HowWeWork";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#0F172A] selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <Hero />
      <AboutUs />
      {/* Digital Products sections preserved for future activation */}
      {/* <DualDeliveryModel /> */}
      {/* <DigitalProducts /> */}
      <TailoredSoftware />
      <HowWeWork />
      <FinalCTA />
      <Footer />
    </main>
  );
}
