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
            className="text-[270px] xl:text-[310px] font-black tracking-tight text-[#345C49] uppercase leading-none text-center opacity-95 transition-all"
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

        </div>
      </section>

      {/* =========================================================================
          2. MOBILE HERO VIEW (< lg screens, matching Figma frame 1:2 exactly)
          ========================================================================= */}
      <section className="block lg:hidden relative pt-24 sm:pt-28 pb-0 overflow-hidden bg-white h-[100dvh] max-h-[100dvh] flex flex-col justify-between">
        
        {/* Soft Background Radial Light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-100/25 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Top Centered Content Block (Moved down gently with larger typography to balance negative space) */}
        <div className="max-w-md mx-auto px-5 w-full flex flex-col items-center text-center shrink-0 pt-6 sm:pt-8">
          
          {/* Main Title: Bold presence with top padding and increased font size */}
          <h1
            className="text-[82px] sm:text-9xl font-black tracking-tight text-[#064E3B] uppercase leading-none pt-2 sm:pt-3"
            style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
          >
            FYCON
          </h1>

          {/* Subtitle Description */}
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-[325px] sm:max-w-sm mx-auto mt-4 mb-5 font-normal">
            We build practical and reliable digital solutions for businesses and individuals, from websites to custom software.
          </p>

          {/* Figma Action Buttons: "Get Started →" and "Our Work" */}
          <div className="flex items-center justify-center gap-3 w-full">
            {/* Primary Button */}
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#064E3B] hover:bg-[#065F46] text-white text-sm font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Secondary Button from Figma */}
            <Link
              href="/#services"
              className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-[#064E3B] border border-[#064E3B] text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 active:scale-95"
            >
              <span>Our Work</span>
            </Link>
          </div>

        </div>

        {/* Bottom Hero Illustration Graphic (Optimized width to reveal end parts with no edge clipping) */}
        <div className="relative w-full flex-1 flex items-end justify-center overflow-hidden mt-3 sm:mt-4 px-2">
          <div className="relative w-full h-full flex items-end justify-center">
            <Image
              src="/figma-mobile-hero-illustration.png"
              alt="Fycon mobile hero illustration with laptop dashboard and digital services"
              fill
              priority
              sizes="100vw"
              className="object-contain object-bottom select-none pointer-events-none drop-shadow-sm scale-[1.08]"
            />
          </div>
        </div>

      </section>
    </>
  );
};
