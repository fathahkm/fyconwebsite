"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export const ScrollToTop: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalHeight > 0) {
        const progress = (currentScroll / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }

      setIsVisible(currentScroll > 150);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SVG dimensions & radius calculation
  const size = 48; // 48px x 48px
  const strokeWidth = 3;
  const center = size / 2;
  const radius = center - strokeWidth / 2; // Fits stroke cleanly along the edge
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 group transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      <div className="relative flex items-center justify-center w-12 h-12 rounded-full shadow-md hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-200">
        {/* SVG Progress Ring serving as the outer boundary itself */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none drop-shadow-sm"
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Neutral track + filled white background */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            className="stroke-emerald-950/15 fill-white"
            strokeWidth={strokeWidth}
          />
          {/* Animated emerald progress ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            className="stroke-emerald-700 transition-[stroke-dashoffset] duration-150 ease-out"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Icon */}
        <ArrowUp className="w-5 h-5 text-slate-700 group-hover:text-emerald-900 group-hover:-translate-y-0.5 transition-all duration-200 z-10" />
      </div>
    </button>
  );
};
