"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatementLine {
  parts: { text: string; highlight?: boolean }[];
}

const DESKTOP_LINES: StatementLine[] = [
  {
    parts: [
      { text: "We’re " },
      { text: "Fycon", highlight: true },
      { text: " — an independent software studio" },
    ],
  },
  {
    parts: [
      { text: "crafting " },
      { text: "fast websites, web apps, and tools", highlight: true },
    ],
  },
  {
    parts: [{ text: "built around the way you actually work." }],
  },
  {
    parts: [{ text: "Every project starts with a real conversation" }],
  },
  {
    parts: [
      { text: "and ends with " },
      { text: "software that feels effortless.", highlight: true },
    ],
  },
];

// Evenly proportioned lines tailored for all mobile screens (16-20 chars each, guaranteed 1 line)
const MOBILE_LINES: StatementLine[] = [
  {
    parts: [
      { text: "We’re " },
      { text: "Fycon", highlight: true },
      { text: " — an" },
    ],
  },
  {
    parts: [{ text: "independent software" }],
  },
  {
    parts: [
      { text: "studio crafting " },
      { text: "fast", highlight: true },
    ],
  },
  {
    parts: [{ text: "websites, web apps,", highlight: true }],
  },
  {
    parts: [{ text: "and custom tools", highlight: true }],
  },
  {
    parts: [{ text: "built for your work." }],
  },
  {
    parts: [{ text: "Every project begins" }],
  },
  {
    parts: [{ text: "with your vision and" }],
  },
  {
    parts: [
      { text: "ends with " },
      { text: "software", highlight: true },
    ],
  },
  {
    parts: [{ text: "made to feel simple.", highlight: true }],
  },
];

export const AboutUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const mobileLineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const [titleActive, setTitleActive] = useState(false);
  const [activeDesktopLines, setActiveDesktopLines] = useState<boolean[]>(
    () => DESKTOP_LINES.map(() => false)
  );
  const [activeMobileLines, setActiveMobileLines] = useState<boolean[]>(
    () => MOBILE_LINES.map(() => false)
  );

  // Observe "About Us" header in the active viewport band
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setTitleActive(entry.isIntersecting);
      },
      { rootMargin: "-12% 0px -12% 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Observe desktop lines individually
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    desktopLineRefs.current.forEach((lineEl, index) => {
      if (!lineEl) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setActiveDesktopLines((prev) => {
            if (prev[index] === entry.isIntersecting) return prev;
            const next = [...prev];
            next[index] = entry.isIntersecting;
            return next;
          });
        },
        { rootMargin: "-18% 0px -18% 0px", threshold: 0.4 }
      );

      observer.observe(lineEl);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Observe mobile lines individually for enlarge + opacity reveal on scroll
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    mobileLineRefs.current.forEach((lineEl, index) => {
      if (!lineEl) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setActiveMobileLines((prev) => {
            if (prev[index] === entry.isIntersecting) return prev;
            const next = [...prev];
            next[index] = entry.isIntersecting;
            return next;
          });
        },
        { rootMargin: "-18% 0px -18% 0px", threshold: 0.4 }
      );

      observer.observe(lineEl);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-24 lg:py-24 rounded-t-[28px] lg:rounded-none border-t border-b-0 border-x-0 border-slate-200/60 lg:border-0 shadow-[0_-10px_28px_-14px_rgba(15,23,42,0.08)] lg:shadow-none bg-white flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 w-full">
        
        {/* Centered Minimal "About Us" Title (Matching Services & Process) */}
        <div
          className={`flex flex-col items-center text-center space-y-3.5 mb-8 sm:mb-12 transition-opacity duration-500 ease-out ${
            titleActive ? "opacity-100" : "opacity-25"
          }`}
        >
          <span className="text-xs font-mono font-semibold tracking-[0.22em] text-[#055144] uppercase">
            About Us
          </span>
          <span
            className={`h-[1.5px] bg-[#055144]/40 transition-all duration-500 ease-out ${
              titleActive ? "w-8" : "w-4"
            }`}
          />
        </div>

        {/* 1. MOBILE (< sm): Centered 10-Line Layout with Enlarge + Opacity Scroll Reveal */}
        <div
          className="sm:hidden text-center text-[clamp(24px,7.6vw,34px)] font-medium tracking-[-0.025em] leading-[1.32] space-y-1"
          style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
        >
          {MOBILE_LINES.map((line, index) => {
            const isActive = activeMobileLines[index];

            return (
              <p
                key={index}
                ref={(el) => {
                  mobileLineRefs.current[index] = el;
                }}
                className={`whitespace-nowrap origin-center will-change-transform transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:scale-100 ${
                  isActive
                    ? "opacity-100 scale-100"
                    : "opacity-20 scale-[0.94]"
                }`}
              >
                {line.parts.map((part, pIdx) => (
                  <span
                    key={pIdx}
                    className={
                      part.highlight
                        ? "text-[#055144] font-semibold"
                        : "text-slate-900"
                    }
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            );
          })}
        </div>

        {/* 2. TABLET & DESKTOP (sm+): Centered Balanced 5-Line Editorial Statement */}
        <div
          className="hidden sm:block text-center text-[32px] lg:text-[40px] xl:text-[46px] font-medium tracking-[-0.02em] leading-[1.28] space-y-1.5"
          style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
        >
          {DESKTOP_LINES.map((line, index) => {
            const isActive = activeDesktopLines[index];

            return (
              <p
                key={index}
                ref={(el) => {
                  desktopLineRefs.current[index] = el;
                }}
                className={`transition-opacity duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
                  isActive ? "opacity-100" : "opacity-20"
                }`}
              >
                {line.parts.map((part, pIdx) => (
                  <span
                    key={pIdx}
                    className={
                      part.highlight
                        ? "text-[#055144] font-semibold"
                        : "text-slate-900"
                    }
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            );
          })}
        </div>

      </div>
    </section>
  );
};
