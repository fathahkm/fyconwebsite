"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const DualDeliveryModel: React.FC = () => {
  return (
    <section id="custom-solutions" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-emerald-950/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
            DUAL DELIVERY MODEL
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            Two ways to  <span className="text-emerald-900"> get started</span>
          </h2>
          {/* CRITICAL RULE: NO paragraph under heading */}
        </div>

        {/* Dual Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* CARD 1: DIGITAL PRODUCTS */}
          <div className="group relative bg-[#FFFDF9] rounded-3xl p-8 sm:p-10 border border-emerald-950/10 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[380px]">
            
            {/* Top Tag */}
            <div className="relative z-10 max-w-xs sm:max-w-[260px]">
              <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                01 / PRODUCTS
              </span>
              
              <h3
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-3 mb-3"
                style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
              >
                Digital Products
              </h3>

              <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                Ready-to-use software built for<br className="hidden sm:inline" /> specific business needs.
              </p>

              {/* Checkpoints */}
              <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Ready to use & quick setup</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Industry-focused architecture</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Simple & predictable pricing</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-2 z-10">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Visual Right / Background Image (Full Vertical Height) */}
            <div className="absolute top-0 right-0 bottom-0 w-full lg:w-1/2 h-full pointer-events-none overflow-hidden rounded-r-3xl hidden sm:block">
              {/* Reduced Gradient Overlay for clearer image visibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/20 to-transparent z-10" />
              <Image
                src="/digital-products-mockup.png"
                alt="Digital Products Washify Mobile App"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>

          </div>

          {/* CARD 2: CUSTOM SOLUTIONS */}
          <div className="group relative bg-[#FFFDF9] rounded-3xl p-8 sm:p-10 border border-emerald-950/10 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[380px]">
            
            {/* Top Tag */}
            <div className="relative z-10 max-w-xs sm:max-w-[260px]">
              <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                02 / CUSTOM SOLUTIONS
              </span>
              
              <h3
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-3 mb-3"
                style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
              >
                Custom Solutions
              </h3>

              <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                Software built specifically around<br className="hidden sm:inline" /> your requirements.
              </p>

              {/* Checkpoints */}
              <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Built around your workflow</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Flexible & adaptable scope</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Full source code included</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-2 z-10">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 text-emerald-950 border border-emerald-900/25 hover:border-emerald-900/50 font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Build a Custom Solution</span>
                <ArrowRight className="w-4 h-4 text-emerald-800 shrink-0" />
              </a>
            </div>

            {/* Visual Right / Background Image (Full Vertical Height) */}
            <div className="absolute top-0 right-0 bottom-0 w-full lg:w-1/2 h-full pointer-events-none overflow-hidden rounded-r-3xl hidden sm:block">
              {/* Reduced Gradient Overlay for clearer image visibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/20 to-transparent z-10" />
              <Image
                src="/custom-solutions-mockup.png"
                alt="Custom Solutions Architecture"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
