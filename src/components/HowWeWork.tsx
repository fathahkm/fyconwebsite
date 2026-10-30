"use client";

import React from "react";
import {
  MessageSquare,
  FileText,
  Code2,
  Settings,
  Rocket,
  Headphones,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  theme: {
    pinColor: string;
    pinShadow: string;
    iconBg: string;
    iconColor: string;
    numColor: string;
    cardBg: string;
    borderColor: string;
  };
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand Your Needs",
    description: "We discuss your goals, requirements, and challenges to understand what you need.",
    icon: MessageSquare,
    theme: {
      pinColor: "bg-rose-500",
      pinShadow: "shadow-rose-500/50",
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
      numColor: "text-rose-300",
      cardBg: "bg-gradient-to-b from-[#FFF5F5] to-white",
      borderColor: "border-rose-200/60",
    },
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "We create the structure, flow and interface based on your requirements.",
    icon: FileText,
    theme: {
      pinColor: "bg-amber-500",
      pinShadow: "shadow-amber-500/50",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      numColor: "text-amber-300",
      cardBg: "bg-gradient-to-b from-[#FFF8F0] to-white",
      borderColor: "border-amber-200/60",
    },
  },
  {
    number: "03",
    title: "Develop & Build",
    description: "The approved solution is developed and built using the appropriate technology.",
    icon: Code2,
    theme: {
      pinColor: "bg-blue-500",
      pinShadow: "shadow-blue-500/50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      numColor: "text-blue-300",
      cardBg: "bg-gradient-to-b from-[#F0F7FF] to-white",
      borderColor: "border-blue-200/60",
    },
  },
  {
    number: "04",
    title: "Test & Refine",
    description: "The software is tested and refined before delivery.",
    icon: Settings,
    theme: {
      pinColor: "bg-pink-500",
      pinShadow: "shadow-pink-500/50",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600",
      numColor: "text-pink-300",
      cardBg: "bg-gradient-to-b from-[#FFF0F5] to-white",
      borderColor: "border-pink-200/60",
    },
  },
  {
    number: "05",
    title: "Launch & Deploy",
    description: "The finished solution is deployed and prepared for use.",
    icon: Rocket,
    theme: {
      pinColor: "bg-emerald-500",
      pinShadow: "shadow-emerald-500/50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
      numColor: "text-emerald-300",
      cardBg: "bg-gradient-to-b from-[#F0FDF4] to-white",
      borderColor: "border-emerald-200/60",
    },
  },
  {
    number: "06",
    title: "Support & Grow",
    description: "Support is available after delivery for fixes, assistance and future improvements.",
    icon: Headphones,
    theme: {
      pinColor: "bg-purple-500",
      pinShadow: "shadow-purple-500/50",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      numColor: "text-purple-300",
      cardBg: "bg-gradient-to-b from-[#F8F5FF] to-white",
      borderColor: "border-purple-200/60",
    },
  },
];

export const HowWeWork: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-white border-t border-emerald-950/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header (Centered like What We Offer) */}
        <div className="text-center mb-14 md:mb-20">
          <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
            OUR PROCESS
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            How We <span className="text-emerald-900">Work</span>
          </h2>
        </div>

        {/* DESKTOP VIEW: Exactly 6 Pinned Cards in 2 Rows of 3 with Connectors */}
        <div className="hidden md:block relative">
          
          {/* TOP ROW: 01, 02, 03 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 relative">
            
            {/* Step 01 */}
            <StepCard step={STEPS[0]} />
            
            {/* Arrow Pill 1 -> 2 */}
            <div className="absolute top-1/2 left-[31%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-rose-200 shadow-sm flex items-center justify-center text-rose-600">
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Step 02 */}
            <StepCard step={STEPS[1]} />

            {/* Arrow Pill 2 -> 3 */}
            <div className="absolute top-1/2 left-[64%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-amber-200 shadow-sm flex items-center justify-center text-amber-600">
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Step 03 */}
            <StepCard step={STEPS[2]} />

          </div>

          {/* S-CURVE VERTICAL CONNECTOR (Step 03 -> Step 04) */}
          <div className="flex justify-end pr-12 my-2 relative z-20">
            <div className="w-8 h-8 rounded-full bg-white border border-blue-200 shadow-sm flex items-center justify-center text-blue-600">
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>

          {/* BOTTOM ROW: 06, 05, 04 (Rendered 04, 05, 06 visually in reverse grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mt-4">
            
            {/* Step 06 (Bottom Left) */}
            <div className="order-3 md:order-1">
              <StepCard step={STEPS[5]} />
            </div>

            {/* Arrow Pill 5 <- 6 */}
            <div className="absolute top-1/2 left-[31%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-purple-200 shadow-sm flex items-center justify-center text-purple-600">
              <ArrowLeft className="w-4 h-4" />
            </div>

            {/* Step 05 (Bottom Center) */}
            <div className="order-2 md:order-2">
              <StepCard step={STEPS[4]} />
            </div>

            {/* Arrow Pill 4 <- 5 */}
            <div className="absolute top-1/2 left-[64%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-emerald-200 shadow-sm flex items-center justify-center text-emerald-700">
              <ArrowLeft className="w-4 h-4" />
            </div>

            {/* Step 04 (Bottom Right) */}
            <div className="order-1 md:order-3">
              <StepCard step={STEPS[3]} />
            </div>

          </div>

        </div>

        {/* MOBILE VIEW: Sticky Vertical Stacked Cards Deck */}
        <div className="md:hidden flex flex-col relative pb-16">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className="sticky w-full transition-transform duration-200"
              style={{
                top: `calc(5rem + ${index * 2.25}rem)`,
                zIndex: index + 10,
              }}
            >
              <div className="pb-8">
                <StepCard step={step} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// Reusable Pinned Step Card Component
const StepCard: React.FC<{ step: ProcessStep }> = ({ step }) => {
  const Icon = step.icon;

  return (
    <div
      className={`group relative ${step.theme.cardBg} rounded-3xl p-8 border ${step.theme.borderColor} shadow-xl md:shadow-md transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 min-h-[260px]`}
    >
      {/* 3D Push Pin Element */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <div className={`w-5 h-5 rounded-full ${step.theme.pinColor} shadow-md ${step.theme.pinShadow} border-2 border-white/80`} />
      </div>

      <div>
        {/* Card Header: Icon + Step Number */}
        <div className="flex items-center justify-between mb-6 pt-2">
          <div className={`w-12 h-12 rounded-2xl ${step.theme.iconBg} ${step.theme.iconColor} flex items-center justify-center shadow-xs`}>
            <Icon className="w-6 h-6 stroke-[2]" />
          </div>

          <span
            className={`text-2xl font-bold font-mono tracking-tight ${step.theme.numColor}`}
          >
            {step.number}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold text-slate-900 mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
        >
          {step.title}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
};
