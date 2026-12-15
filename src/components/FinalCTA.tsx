"use client";

import React from "react";
import { Phone } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section
      className="relative pt-8 md:pt-12 pb-6 md:pb-8 rounded-t-[28px] lg:rounded-none border-t border-b-0 border-x-0 border-slate-200/60 lg:border-0 shadow-[0_-10px_28px_-14px_rgba(15,23,42,0.08)] lg:shadow-none bg-white overflow-hidden"
    >
      {/* Clean Bottom-Half Footer Bridge (avoids CSS gradient border-box repeat seam) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#03332B] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Compact Centered CTA Card Bridged into Footer */}
        <div className="bg-[#F2F7F5] rounded-[26px] md:rounded-[28px] px-5 py-8 md:px-10 md:py-11 text-center border border-[#055144]/15 shadow-[0_20px_50px_-15px_rgba(3,51,43,0.28)]">
          
          {/* Title */}
          <h2
            className="text-[26px] sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15] max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
          >
            Ready to build something{" "}
            <span className="text-[#055144]">that works for you?</span>
          </h2>

          {/* Short Sentence */}
          <p className="text-slate-600 text-xs md:text-sm max-w-[30ch] md:max-w-md mx-auto mt-2.5 mb-6 leading-relaxed">
            Tell us what you&apos;re looking to build and we&apos;ll help you shape the right solution.
          </p>

          {/* Single Centered Call Now Button */}
          <div className="flex items-center justify-center">
            <a
              href="tel:7306164334"
              className="group inline-flex items-center gap-3 bg-[#055144] hover:bg-[#076858] text-white text-xs sm:text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Call Now</span>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#055144] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
