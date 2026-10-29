"use client";

import React from "react";
import Link from "next/link";
import { CodeGlobe } from "./CodeGlobe";

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-0 lg:pb-0 overflow-hidden bg-white flex flex-col justify-center min-h-[85vh] lg:h-screen lg:max-h-screen">
      
      {/* Ambient Radial Lighting Behind Globe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] lg:w-[850px] h-[550px] lg:h-[850px] bg-emerald-100/25 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Giant FYCON Background Typography (Matching Reference Image) */}
      <div className="absolute top-20 sm:top-24 md:top-28 lg:top-[10vh] xl:top-[8vh] left-0 right-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span
          className="text-[95px] sm:text-[170px] md:text-[230px] lg:text-[270px] xl:text-[310px] font-black tracking-tight text-[#345C49] uppercase leading-none text-center opacity-95 transition-all"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          FYCON
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full h-full relative z-10 flex flex-col justify-center">
        
        {/* Main Hero Visual Area */}
        <div className="relative flex flex-col items-center justify-center min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] lg:h-full">
          
          {/* Central Rotating Code-Contained World Globe (Grand Size & Shifted down to cover only lower part of C) */}
          <div className="relative z-10 my-4 sm:my-2 lg:my-0 lg:translate-y-16 xl:translate-y-20 transition-transform duration-300">
            <CodeGlobe />
          </div>

          {/* DESKTOP FLANKS: Left Description & Right Services Index */}
          <div className="hidden lg:flex absolute inset-x-0 bottom-5 xl:bottom-7 items-end justify-between pointer-events-none z-20">
            
            {/* LEFT FLANK: "How it works?" Circle Badge + Narrative + Dotted Line */}
            <div className="pointer-events-auto max-w-[280px] xl:max-w-xs space-y-3 xl:space-y-3.5 text-left">
              
              {/* Circular Action Badge */}
              <a
                href="#process"
                className="w-20 h-20 xl:w-22 xl:h-22 rounded-full bg-[#3D6955] hover:bg-[#325746] text-white flex items-center justify-center text-center font-medium text-xs shadow-md hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>How it works?</span>
              </a>

              {/* Supporting Editorial Copy */}
              <p className="text-slate-700 text-xs xl:text-sm leading-relaxed font-normal">
                We build practical and reliable digital solutions for businesses and individuals, from websites to custom software.
              </p>

              {/* Dotted Trail Indicator */}
              <div className="flex items-center gap-1.5 pt-0.5 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-800" />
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

        {/* MOBILE & TABLET LAYOUT (< lg screens) */}
        <div className="block lg:hidden mt-8 pt-4 border-t border-emerald-950/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            
            {/* Left Narrative Mobile */}
            <div className="space-y-4 text-left">
              <a
                href="#process"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3D6955] text-white text-xs font-semibold shadow-sm"
              >
                <span>How it works?</span>
              </a>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                We build practical and reliable digital solutions for businesses and individuals, from websites to custom software.
              </p>
              <div className="flex items-center gap-1 text-slate-300 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-800" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              </div>
            </div>

            {/* Right Services Index Mobile */}
            <div className="space-y-3.5 text-left bg-white/70 backdrop-blur-sm p-4 rounded-2xl border border-emerald-950/10 shadow-xs">
              <span className="text-[10px] font-bold tracking-wider text-emerald-900 uppercase">
                Featured Services
              </span>
              
              <Link
                href="/#services"
                className="flex items-center gap-3 pt-1 text-slate-900 hover:text-emerald-900 text-xs sm:text-sm font-bold"
              >
                <span className="text-slate-400 font-mono text-xs">01</span>
                <span className="h-4 w-[1px] bg-slate-300" />
                <span>Websites</span>
              </Link>

              <Link
                href="/#services"
                className="flex items-center gap-3 text-slate-900 hover:text-emerald-900 text-xs sm:text-sm font-bold"
              >
                <span className="text-slate-400 font-mono text-xs">02</span>
                <span className="h-4 w-[1px] bg-slate-300" />
                <span>Custom Software</span>
              </Link>

              <Link
                href="/#services"
                className="flex items-center gap-3 text-slate-900 hover:text-emerald-900 text-xs sm:text-sm font-bold"
              >
                <span className="text-slate-400 font-mono text-xs">03</span>
                <span className="h-4 w-[1px] bg-slate-300" />
                <span>Mobile Applications</span>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
