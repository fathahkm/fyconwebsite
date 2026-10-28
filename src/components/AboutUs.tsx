"use client";

import React from "react";
import { CheckCircle2, Code2, Users2, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-emerald-950/5 relative overflow-hidden">
      {/* Background Soft Accent Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Pill & Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
            WHO WE ARE
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2 max-w-3xl leading-[1.16]"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            Software engineered around <br className="hidden sm:inline" />
            <span className="text-emerald-900">the exact way you operate.</span>
          </h2>
        </div>

        {/* Two-Column Grid: Narrative Story on Left, Value Pillars on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: About Story & Mission Card */}
          <div className="lg:col-span-6 bg-[#FFFDF9] rounded-3xl p-8 sm:p-10 border border-emerald-950/10 shadow-lg flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-900/15 px-3 py-1 rounded-full text-xs font-semibold text-emerald-900">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>Independent Software Brand</span>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug"
                style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
              >
                We believe your software should adapt to you — not the other way around.
              </h3>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Fycon is an independent software studio committed to building purposeful, high-craft digital solutions. We don&apos;t build bloated, generic systems or force you into rigid pre-made templates.
                </p>
                <p>
                  Whether it&apos;s a high-converting business website, an elegant celebration portal, or an end-to-end bespoke management platform, every line of code is structured around your specific workflows, goals, and brand voice.
                </p>
              </div>

              {/* Core Deliverable Checklist */}
              <ul className="space-y-3 pt-2 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Direct engineering communication with zero sales bureaucracy</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Bespoke architecture built for speed, SEO, and long-term reliability</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>100% intellectual property & source code ownership</span>
                </li>
              </ul>
            </div>

            {/* Bottom CTA Link */}
            <div className="pt-8 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Ready to collaborate?
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors group"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* RIGHT: 3 Distinct Core Pillar Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            
            {/* Pillar 1 */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-emerald-950/10 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-5 hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0 shadow-xs">
                <Code2 className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                  Tailored Architecture
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  We architect every application and website from scratch using modern web technologies, ensuring blazing speed, clean design, and smooth user experiences.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-emerald-950/10 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-5 hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 shadow-xs">
                <Users2 className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                  Direct Founder Collaboration
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  You work directly with the developers building your software. Clear updates, fast iterations, and honest advisory at every stage of the build.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-emerald-950/10 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-5 hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                  Reliability & Complete Ownership
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  No vendor lock-in or recurring platform hostage fees. You receive clean source code, dedicated post-launch support, and full asset ownership.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

