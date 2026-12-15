"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface ServiceItem {
  number: string;
  label: string;
  title: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    label: "WEB PRESENCE",
    title: "Business Websites",
    description:
      "Fast, search-ready websites built to earn trust and turn visitors into direct enquiries.",
  },
  {
    number: "02",
    label: "CELEBRATION",
    title: "Wedding Websites",
    description:
      "Digital invitations with live RSVP tracking, venue maps, schedules, and photo galleries.",
  },
  {
    number: "03",
    label: "COMMERCE",
    title: "E-commerce",
    description:
      "Online stores with smooth checkout flows, UPI & card payments, and synced inventory.",
  },
  {
    number: "04",
    label: "TAILORED SYSTEMS",
    title: "Custom Software",
    description:
      "Internal portals, billing tools, and automated workflows built around how your team works.",
  },
  {
    number: "05",
    label: "MOBILE APP",
    title: "Mobile Applications",
    description:
      "Responsive Android and iOS apps crafted for everyday reliability and clean usability.",
  },
  {
    number: "06",
    label: "LOCAL DISCOVERY",
    title: "Google Business Profile",
    description:
      "Local search setup and Maps optimization that convert nearby searches into direct calls.",
  },
];

/* Subtle 3-leaf / 3-dot mark inspired by the reference card footer */
const CardMark: React.FC = () => (
  <div className="flex items-end justify-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
    <span className="w-1.5 h-2.5 rounded-full bg-emerald-300/75 -rotate-12 transition-transform duration-300 group-hover:-rotate-18" />
    <span className="w-1.5 h-3.5 rounded-full bg-emerald-200 transition-transform duration-300 group-hover:-translate-y-0.5" />
    <span className="w-1.5 h-2.5 rounded-full bg-emerald-300/75 rotate-12 transition-transform duration-300 group-hover:rotate-18" />
  </div>
);

export const TailoredSoftware: React.FC = () => {
  return (
    <section
      className="py-20 md:py-24 lg:py-16 xl:py-20 bg-white border-t lg:border-t-0 border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center space-y-3.5 mb-12 md:mb-14 lg:mb-10 xl:mb-12">
          <span className="text-xs font-mono font-semibold tracking-[0.22em] text-[#055144] uppercase">
            Services
          </span>
          <span className="w-8 h-[1.5px] bg-[#055144]/40" />
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]"
            style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
          >
            What we build
          </h2>
        </div>

        {/* =========================================================================
            1. DESKTOP (lg+): TWO ROWS OF 3 GENTLY FANNED MINIMALIST CARDS
            ========================================================================= */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-x-8 gap-y-8 xl:gap-y-10 items-stretch pt-2 pb-4">
          {SERVICES.map((service, index) => {
            const posInRow = index % 3;
            const tiltClass =
              posInRow === 0
                ? "-rotate-2 translate-y-3"
                : posInRow === 1
                ? "rotate-0 -translate-y-1"
                : "rotate-2 translate-y-3";

            return (
              <a
                key={service.number}
                href="#contact"
                className={`group relative bg-[#055144] hover:bg-[#065E4F] text-white rounded-[28px] px-7 py-7 xl:px-8 xl:py-8 min-h-[255px] xl:min-h-[290px] flex flex-col items-center justify-between text-center border border-white/10 shadow-[0_24px_48px_-14px_rgba(5,81,68,0.28)] hover:shadow-[0_32px_60px_-14px_rgba(5,81,68,0.38)] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-2 ${tiltClass}`}
              >
                {/* Top Minimal Label */}
                <div className="flex items-center justify-center gap-2 text-[10px] font-mono tracking-[0.18em] text-emerald-200/75 uppercase">
                  <span>{service.number}</span>
                  <span>•</span>
                  <span>{service.label}</span>
                </div>

                {/* Center Service Name + Small Description */}
                <div className="my-auto py-6 space-y-3">
                  <h3
                    className="text-2xl xl:text-[26px] font-bold tracking-tight text-white leading-snug"
                    style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-sm text-emerald-50/80 leading-relaxed max-w-[26ch] mx-auto">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Minimal Mark & Subtle Hover Arrow */}
                <div className="relative h-6 flex items-center justify-center w-full">
                  <div className="transition-opacity duration-200 group-hover:opacity-0">
                    <CardMark />
                  </div>
                  <span className="absolute inline-flex items-center gap-1 text-xs font-medium text-emerald-200 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span>Start a project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* =========================================================================
            2. MOBILE & TABLET (< lg): TOUCH-SWIPEABLE MINIMALIST CARDS
            ========================================================================= */}
        <div className="lg:hidden -mx-5 px-5 overflow-x-auto flex gap-4 snap-x snap-mandatory pb-4 no-scrollbar">
          {SERVICES.map((service) => (
            <a
              key={service.number}
              href="#contact"
              className="group w-[78vw] max-w-[290px] sm:w-[300px] shrink-0 snap-center bg-[#055144] text-white rounded-[26px] px-6 py-8 min-h-[300px] flex flex-col items-center justify-between text-center border border-white/10 shadow-[0_18px_36px_-12px_rgba(5,81,68,0.28)] active:scale-[0.98] transition-transform duration-200"
            >
              {/* Top Minimal Label */}
              <div className="flex items-center justify-center gap-2 text-[10px] font-mono tracking-[0.18em] text-emerald-200/75 uppercase">
                <span>{service.number}</span>
                <span>•</span>
                <span>{service.label}</span>
              </div>

              {/* Center Service Name + Small Description */}
              <div className="my-auto py-5 space-y-3">
                <h3
                  className="text-2xl font-bold tracking-tight text-white leading-snug"
                  style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50/80 leading-relaxed max-w-[25ch] mx-auto">
                  {service.description}
                </p>
              </div>

              {/* Bottom Minimal Mark */}
              <CardMark />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
