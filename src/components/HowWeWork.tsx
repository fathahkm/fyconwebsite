"use client";

import React, { useState } from "react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "We align on your goals, users, and scope directly with the builder.",
  },
  {
    number: "02",
    title: "Design",
    description: "We map the user flow and craft clean, purposeful screens first.",
  },
  {
    number: "03",
    title: "Build",
    description: "We write fast, maintainable code with regular progress check-ins.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Tested across devices and deployed live with full ownership.",
  },
  {
    number: "05",
    title: "Support",
    description: "Ongoing fixes, updates, and improvements as your product grows.",
  },
];

export const HowWeWork: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>("02");

  return (
    <section className="relative py-14 md:py-28 lg:py-24 rounded-t-[28px] lg:rounded-none border-t border-b-0 border-x-0 border-slate-200/60 lg:border-0 shadow-[0_-10px_28px_-14px_rgba(15,23,42,0.08)] lg:shadow-none bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Centered Minimal Editorial Header */}
        <div className="mb-10 sm:mb-16 md:mb-24 space-y-3.5 text-center flex flex-col items-center">
          <span className="text-xs font-mono font-semibold tracking-[0.22em] text-[#055144] uppercase">
            Process
          </span>
          <span className="w-8 h-[1.5px] bg-[#055144]/40" />
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]"
            style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
          >
            How we work
          </h2>
        </div>

        {/* =========================================================================
            1. MOBILE (< sm): VERTICAL STICKY STACKING CARDS ON SCROLL
            ========================================================================= */}
        <div className="sm:hidden max-w-md mx-auto pb-8">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;

            return (
              <div
                key={step.number}
                className={`sticky ${!isLast ? "pb-6" : "pb-0"}`}
                style={{
                  top: `calc(5.25rem + ${index * 16}px)`,
                  zIndex: index + 10,
                }}
              >
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-[0_14px_34px_-12px_rgba(5,81,68,0.16)] flex flex-col justify-between min-h-[195px]">
                  <div className="mb-4">
                    <span
                      className="text-3xl font-extrabold tracking-tighter text-[#055144] leading-none"
                      style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="text-xl font-bold tracking-tight text-slate-900 mb-2"
                      style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            2. TABLET & DESKTOP (sm+): 5-COLUMN CLIPPED-NUMERAL ROW
            ========================================================================= */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12 md:gap-x-8 lg:gap-x-10">
          {STEPS.map((step) => {
            const isActive = activeStep === step.number;

            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(step.number)}
                onClick={() => setActiveStep(step.number)}
                className="group cursor-pointer text-center flex flex-col items-center select-none"
              >
                {/* Giant Bottom-Clipped Numeral */}
                <div className="h-[62px] lg:h-[82px] xl:h-[92px] overflow-hidden flex items-start justify-center mb-4 lg:mb-6">
                  <span
                    className={`text-[80px] lg:text-[104px] xl:text-[118px] font-extrabold leading-[0.88] tracking-tighter transition-colors duration-300 ${
                      isActive
                        ? "text-[#055144]"
                        : "text-slate-200 group-hover:text-slate-300"
                    }`}
                    style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Step Title */}
                <h3
                  className={`text-base lg:text-xl font-bold tracking-tight mb-2 lg:mb-3 transition-colors duration-200 ${
                    isActive ? "text-slate-900" : "text-slate-800"
                  }`}
                  style={{ fontFamily: "var(--font-jarkanda), 'General Sans', sans-serif" }}
                >
                  {step.title}
                </h3>

                {/* Micro Description */}
                <p className="text-xs lg:text-sm text-slate-500 leading-relaxed max-w-[20ch] lg:max-w-[23ch] mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
