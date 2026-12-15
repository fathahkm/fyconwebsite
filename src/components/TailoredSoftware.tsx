"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronUp, ChevronDown } from "lucide-react";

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const prevCard = () => {
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > 40) nextCard();
    else if (distance < -40) prevCard();
  };

  return (
    <section
      className="relative py-14 md:py-24 lg:py-16 xl:py-20 rounded-t-[28px] lg:rounded-none border-t border-b-0 border-x-0 border-slate-200/60 lg:border-0 shadow-[0_-10px_28px_-14px_rgba(15,23,42,0.08)] lg:shadow-none bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center space-y-3.5 mb-10 md:mb-14 lg:mb-10 xl:mb-12">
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
            2. MOBILE & TABLET (< lg): VERTICAL 3D CARD FLIP DECK
            ========================================================================= */}
        <div className="lg:hidden flex flex-col items-center">
          {/* 3D Vertical Stacked Flip Container */}
          <div
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            className="relative w-full max-w-[330px] sm:max-w-[360px] h-[355px] touch-pan-y"
          >
            {SERVICES.map((service, index) => {
              // Circular relative offset from activeIndex
              const offset =
                (index - activeIndex + SERVICES.length) % SERVICES.length;

              const isFront = offset === 0;
              const isSecond = offset === 1;
              const isThird = offset === 2;
              const isFlippedAway = offset === SERVICES.length - 1;

              let cardClasses = "pointer-events-none z-0 bg-[#03362D]";
              let transformStyle = "translate3d(0, 48px, 0) scale(0.84)";
              let opacityValue = 0;

              if (isFront) {
                cardClasses =
                  "z-30 bg-[#055144] shadow-[0_24px_48px_-14px_rgba(5,81,68,0.34)]";
                transformStyle = "translate3d(0, 0px, 0) scale(1)";
                opacityValue = 1;
              } else if (isSecond) {
                cardClasses =
                  "z-20 bg-[#04453A] shadow-[0_14px_28px_-12px_rgba(5,81,68,0.22)] cursor-pointer";
                transformStyle = "translate3d(0, 18px, 0) scale(0.94)";
                opacityValue = 0.96;
              } else if (isThird) {
                cardClasses =
                  "z-10 bg-[#03382F] shadow-md cursor-pointer";
                transformStyle = "translate3d(0, 36px, 0) scale(0.88)";
                opacityValue = 0.82;
              } else if (isFlippedAway) {
                cardClasses = "z-40 pointer-events-none bg-[#055144]";
                transformStyle = "translate3d(0, -56px, 0) scale(0.96)";
                opacityValue = 0;
              }

              return (
                <div
                  key={service.number}
                  onClick={nextCard}
                  className={`absolute inset-x-0 top-0 h-[305px] rounded-[26px] px-6 py-7 flex flex-col items-center justify-between text-center border border-white/12 select-none will-change-transform transition-[transform,opacity,background-color,box-shadow] duration-[850ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] ${cardClasses}`}
                  style={{
                    transform: transformStyle,
                    opacity: opacityValue,
                  }}
                >
                  {/* Top Minimal Label */}
                  <div
                    className={`flex items-center justify-center gap-2 text-[10px] font-mono tracking-[0.18em] text-emerald-200/75 uppercase transition-opacity duration-700 ease-out ${
                      isFront ? "opacity-100 delay-75" : "opacity-45"
                    }`}
                  >
                    <span>{service.number}</span>
                    <span>•</span>
                    <span>{service.label}</span>
                  </div>

                  {/* Center Service Name + Small Description */}
                  <div
                    className={`my-auto py-3 space-y-2.5 transition-all duration-700 ease-out ${
                      isFront ? "opacity-100 translate-y-0 delay-75" : "opacity-30 translate-y-2"
                    }`}
                  >
                    <h3
                      className="text-2xl font-bold tracking-tight text-white leading-snug"
                      style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-50/80 leading-relaxed max-w-[26ch] mx-auto">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom CTA Link (stops propagation so tapping link goes to #contact, tapping card flips) */}
                  <div
                    className={`flex items-center justify-center w-full transition-opacity duration-500 ${
                      isFront ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <a
                      href="#contact"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 hover:text-white bg-white/10 hover:bg-white/15 px-4 py-1.5 rounded-full transition-colors"
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Vertical Flip Controls + Animated Deck Dots */}
          <div className="flex items-center justify-center gap-4 mt-3">
            <button
              type="button"
              onClick={prevCard}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#055144] hover:text-[#055144] flex items-center justify-center shadow-xs active:scale-95 transition-all duration-200"
              aria-label="Previous service"
            >
              <ChevronUp className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {SERVICES.map((service, idx) => (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to ${service.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ease-out ${
                    idx === activeIndex
                      ? "w-5 bg-[#055144]"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextCard}
              className="w-10 h-10 rounded-full bg-[#055144] hover:bg-[#076858] text-white flex items-center justify-center shadow-sm active:scale-95 transition-all duration-200"
              aria-label="Next service"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
