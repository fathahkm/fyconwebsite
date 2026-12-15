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
    <main className="min-h-screen bg-white text-[#0F172A] selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />

      {/* Section 1: Hero (Pinned base card on desktop) */}
      <div className="lg:sticky lg:top-0 lg:z-10">
        <Hero />
      </div>

      {/* Section 2: About Us (Slides smoothly over Hero on desktop) */}
      <div id="about" className="relative lg:z-20">
        <div className="lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center bg-white lg:rounded-t-[32px] lg:shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.1)]">
          <AboutUs />
        </div>
      </div>

      {/* Sections preserved for future activation */}
      {/* <DualDeliveryModel /> */}
      {/* <DigitalProducts /> */}

      {/* Section 3: Services (Slides smoothly over About Us on desktop) */}
      <div id="services" className="relative lg:z-30">
        <div className="lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center bg-white lg:rounded-t-[32px] lg:shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.1)]">
          <TailoredSoftware />
        </div>
      </div>

      {/* Section 4: How We Work (Slides smoothly over Services on desktop) */}
      <div id="process" className="relative lg:z-40">
        <div className="lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center bg-white lg:rounded-t-[32px] lg:shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.1)]">
          <HowWeWork />
        </div>
      </div>

      {/* Section 5: Contact CTA + Footer (Final card sliding over Process on desktop) */}
      <div id="contact" className="relative lg:z-50 bg-[#03332B] lg:bg-[linear-gradient(to_bottom,#FFFFFF_160px,#03332B_160px)] lg:rounded-t-[32px] lg:shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.14)] lg:overflow-hidden">
        <FinalCTA />
        <Footer />
      </div>
    </main>
  );
}
