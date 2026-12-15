"use client";

import React from "react";
import { ArrowRight, Phone } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section
      className="pt-8 md:pt-12 pb-6 md:pb-8 bg-[linear-gradient(to_bottom,#FFFFFF_50%,#03332B_50%)]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Compact Centered CTA Card Bridged into Footer */}
        <div className="bg-[#F2F7F5] rounded-[24px] sm:rounded-[28px] px-6 py-9 sm:px-10 sm:py-11 text-center border border-[#055144]/15 shadow-[0_20px_50px_-15px_rgba(3,51,43,0.28)]">
          
          {/* Simple Centered Title */}
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15] max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
          >
            Ready to build something{" "}
            <span className="text-[#055144]">that works for you?</span>
          </h2>

          {/* Short Sentence */}
          <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto mt-2.5 mb-6 leading-relaxed">
            Tell us what you&apos;re looking to build and we&apos;ll help you shape the right solution.
          </p>

          {/* Centered Action Buttons: WhatsApp + Direct Call */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/917306164334"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#055144] hover:bg-[#076858] text-white text-xs sm:text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Chat on WhatsApp</span>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#055144] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
            </a>

            <a
              href="tel:7306164334"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#055144] border border-[#055144]/25 hover:border-[#055144] text-xs sm:text-sm font-semibold px-5 py-2.5 sm:py-3 rounded-full shadow-xs hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Direct Call</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
