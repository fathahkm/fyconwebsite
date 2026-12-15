"use client";

import React, { useEffect, useRef, useState } from "react";

export const AboutUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 sm:py-32 md:py-40 bg-white border-t border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Minimal "About Us" Title */}
        <div
          className={`flex items-center gap-3 mb-8 sm:mb-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-xs font-mono font-semibold tracking-[0.2em] text-[#055144] uppercase">
            About Us
          </span>
          <span
            className={`h-[1.5px] bg-[#055144]/40 transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? "w-10" : "w-0"
            }`}
          />
        </div>

        {/* Large Font-Sized Editorial Statement Paragraph with Smooth Staggered Reveal */}
        <p
          className="text-2xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-medium tracking-tight text-slate-900 leading-[1.24] sm:leading-[1.2]"
          style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
        >
          <span
            className={`inline transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible
                ? "opacity-100 blur-0"
                : "opacity-0 blur-[3px]"
            }`}
          >
            Fycon is an independent software studio.{" "}
          </span>
          <span
            className={`inline text-slate-500 transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible
                ? "opacity-100 blur-0"
                : "opacity-0 blur-[3px]"
            }`}
          >
            We design and build{" "}
          </span>
          <span
            className={`inline text-[#055144] font-semibold transition-all duration-700 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible
                ? "opacity-100 blur-0"
                : "opacity-0 blur-[3px]"
            }`}
          >
            websites, web apps, and custom systems{" "}
          </span>
          <span
            className={`inline transition-all duration-700 delay-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible
                ? "opacity-100 blur-0"
                : "opacity-0 blur-[3px]"
            }`}
          >
            shaped around the way you work — direct with the engineers, zero agency bloat.
          </span>
        </p>

      </div>
    </section>
  );
};
