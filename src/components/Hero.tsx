"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CodeGlobe } from "./CodeGlobe";

export const Hero: React.FC = () => {
  return (
    <>
      {/* =========================================================================
          1. DESKTOP HERO VIEW (lg:flex, Exactly our current approved desktop style)
          ========================================================================= */}
      <section className="hidden lg:flex relative pt-0 pb-0 overflow-hidden bg-white flex-col justify-center h-screen max-h-screen">
        
        {/* Ambient Radial Lighting Behind Globe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-emerald-100/25 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Giant FYCON Background Typography */}
        <div className="absolute top-[10vh] xl:top-[8vh] left-0 right-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span
            className="text-[270px] xl:text-[310px] font-black tracking-tight text-[#055144] uppercase leading-none text-center opacity-95 transition-all"
            style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
          >
            FYCON
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full h-full relative z-10 flex flex-col justify-center">
          
          {/* Main Hero Visual Area */}
          <div className="relative flex flex-col items-center justify-center min-h-[580px] h-full">
            
            {/* Central Rotating Code-Contained World Globe (Grand Size & Shifted down to cover only lower part of C) */}
            <div className="relative z-10 my-0 translate-y-16 xl:translate-y-20 transition-transform duration-300">
              <CodeGlobe />
            </div>

            {/* DESKTOP FLANKS: Left Description & Right Services Index */}
            <div className="absolute inset-x-0 bottom-5 xl:bottom-7 flex items-end justify-between pointer-events-none z-20">
              
              {/* LEFT FLANK: "How it works?" Circle Badge + Narrative + Dotted Line */}
              <div className="pointer-events-auto max-w-[280px] xl:max-w-xs space-y-3 xl:space-y-3.5 text-left">
                
                {/* Circular Action Badge */}
                <a
                  href="#process"
                  className="w-20 h-20 xl:w-22 xl:h-22 rounded-full bg-[#055144] hover:bg-[#076858] text-white flex items-center justify-center text-center font-medium text-xs shadow-md hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>How it works?</span>
                </a>

                {/* Supporting Editorial Copy */}
                <p className="text-slate-700 text-xs xl:text-sm leading-relaxed font-normal">
                  We build practical and reliable digital solutions for businesses and individuals, from websites to custom software.
                </p>

                {/* Dotted Trail Indicator */}
                <div className="flex items-center gap-1.5 pt-0.5 text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#055144]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                </div>

              </div>

              {/* RIGHT FLANK: 01, 02, 03 Services Index */}
              <div className="pointer-events-auto space-y-3.5 xl:space-y-4 text-left pb-1">
                
                {/* 01 Websites */}
                <a
                  href="#services"
                  className="group flex items-center gap-4 transition-transform hover:translate-x-1.5 duration-200"
                >
                  <span className="text-slate-400 font-mono text-xs xl:text-sm font-semibold tracking-wider">
                    01
                  </span>
                  <span className="h-7 xl:h-8 w-[1.5px] bg-slate-300/80 group-hover:bg-emerald-700 transition-colors" />
                  <span className="text-slate-900 group-hover:text-emerald-900 font-bold text-sm xl:text-base tracking-tight transition-colors">
                    Websites
                  </span>
                </a>

                {/* 02 Custom Software */}
                <a
                  href="#services"
                  className="group flex items-center gap-4 transition-transform hover:translate-x-1.5 duration-200"
                >
                  <span className="text-slate-400 font-mono text-xs xl:text-sm font-semibold tracking-wider">
                    02
                  </span>
                  <span className="h-7 xl:h-8 w-[1.5px] bg-slate-300/80 group-hover:bg-emerald-700 transition-colors" />
                  <span className="text-slate-900 group-hover:text-emerald-900 font-bold text-sm xl:text-base tracking-tight transition-colors">
                    Custom<br />Software
                  </span>
                </a>

                {/* 03 Mobile Applications */}
                <a
                  href="#services"
                  className="group flex items-center gap-4 transition-transform hover:translate-x-1.5 duration-200"
                >
                  <span className="text-slate-400 font-mono text-xs xl:text-sm font-semibold tracking-wider">
                    03
                  </span>
                  <span className="h-7 xl:h-8 w-[1.5px] bg-slate-300/80 group-hover:bg-emerald-700 transition-colors" />
                  <span className="text-slate-900 group-hover:text-emerald-900 font-bold text-sm xl:text-base tracking-tight transition-colors">
                    Mobile<br />Applications
                  </span>
                </a>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          2. MOBILE HERO VIEW (< lg screens, Swiss Big-Type Poster Layout)
          ========================================================================= */}
      <section className="block lg:hidden relative pt-28 sm:pt-32 pb-0 px-5 overflow-hidden bg-white h-[100dvh] max-h-[100dvh] flex flex-col justify-between text-center">
        
        {/* Subtle Full-Bleed Custom Architectural Background */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
          <Image
            src="/mobile-hero-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.24]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/60" />
        </div>

        {/* Upper Monumental Display Type */}
        <div className="relative z-10 pt-2 sm:pt-4">
          <h1
            className="text-[22vw] sm:text-[116px] font-normal uppercase tracking-[-0.01em] text-[#055144] leading-[0.92]"
            style={{ fontFamily: "'Anton', var(--font-jarkanda), sans-serif" }}
          >
            Software
            <br />
            Built
            <br />
            For You.
          </h1>
        </div>

        {/* Center Quiet Editorial Band */}
        <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center space-y-3.5">
          <span className="text-xs sm:text-sm font-bold tracking-[0.18em] text-slate-900 uppercase">
            fycon.in
          </span>

          <p className="text-slate-600 text-sm sm:text-base leading-[1.55] max-w-[32ch] mx-auto text-center text-balance font-normal">
            We build practical and reliable digital solutions for businesses and individuals, from websites to custom software.
          </p>

          <div className="pt-1">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2.5 bg-[#055144] hover:bg-[#076858] text-white text-xs sm:text-sm font-semibold pl-5 pr-2 py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
            >
              <span>Get Started</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#055144] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Monumental FYCON Wordmark Anchor */}
        <div className="relative z-10 pointer-events-none select-none overflow-hidden -mx-5 pt-1">
          <span
            className="block text-[27vw] sm:text-[150px] font-black uppercase tracking-[-0.03em] text-[#055144] leading-[0.74] translate-y-[6%]"
            style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
          >
            FYCON
          </span>
        </div>

      </section>
    </>
  );
};
