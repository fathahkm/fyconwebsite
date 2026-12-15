"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatementLine {
  parts: { text: string; highlight?: boolean }[];
}

const LINES: StatementLine[] = [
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

export const AboutUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const [titleActive, setTitleActive] = useState(false);
  const [activeLines, setActiveLines] = useState<boolean[]>(
    () => LINES.map(() => false)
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

  // Observe each line individually so it illuminates on scroll and dims when scrolled past
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    lineRefs.current.forEach((lineEl, index) => {
      if (!lineEl) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setActiveLines((prev) => {
            if (prev[index] === entry.isIntersecting) return prev;
            const next = [...prev];
            next[index] = entry.isIntersecting;
            return next;
          });
        },
        {
          // Middle 64% of the viewport acts as the active reading band
          rootMargin: "-18% 0px -18% 0px",
          threshold: 0.4,
        }
      );

      observer.observe(lineEl);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-24 bg-white border-t lg:border-t-0 border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Minimal "About Us" Title */}
        <div
          className={`flex items-center gap-3 mb-8 sm:mb-12 transition-opacity duration-500 ease-out ${
            titleActive ? "opacity-100" : "opacity-25"
          }`}
        >
          <span className="text-xs font-mono font-semibold tracking-[0.22em] text-[#055144] uppercase">
            About Us
          </span>
          <span
            className={`h-[1.5px] bg-[#055144]/40 transition-all duration-500 ease-out ${
              titleActive ? "w-12" : "w-6"
            }`}
          />
        </div>

        {/* Balanced Line-by-Line Scroll Opacity Reveal */}
        <div
          className="text-[22px] sm:text-[32px] lg:text-[40px] xl:text-[46px] font-medium tracking-[-0.02em] leading-[1.35] sm:leading-[1.28] space-y-1 sm:space-y-1.5"
          style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
        >
          {LINES.map((line, index) => {
            const isActive = activeLines[index];

            return (
              <p
                key={index}
                ref={(el) => {
                  lineRefs.current[index] = el;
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
