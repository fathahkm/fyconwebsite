"use client";

import React from "react";
import { MessageSquare, Mail, Phone, ArrowRight, MessageCircle } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-[#FAF9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Rounded Elevated CTA Container */}
        <div className="relative bg-gradient-to-br from-[#FFFDF9] via-white to-emerald-50/30 rounded-3xl p-8 sm:p-12 lg:p-16 border border-emerald-950/10 shadow-xl overflow-hidden">
          
          {/* Subtle Ambient Background Light */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* LEFT COLUMN: Content & Actions */}
            <div className="lg:col-span-7 space-y-6">
              
              <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
                START THE CONVERSATION
              </span>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]"
                style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
              >
                Have an idea or a <br className="hidden sm:inline" />
                <span className="text-emerald-900">requirement?</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
                Let&apos;s turn it into a practical, reliable software solution. Reach out directly — no sales representatives, no automated telephone menus, no runaround.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
                
                {/* Row 1 on Mobile (WhatsApp & Schedule Call) */}
                <div className="flex items-center gap-3">
                  {/* WhatsApp Direct */}
                  <a
                    href="https://wa.me/917306164334"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-medium text-xs sm:text-sm px-5 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-white" />
                    <span>WhatsApp Us</span>
                  </a>

                  {/* Schedule Call */}
                  <a
                    href="tel:7306164334"
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-emerald-950/5 text-slate-700 font-medium text-xs sm:text-sm px-4 py-3 rounded-full transition-all duration-200 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-emerald-800" />
                    <span>Schedule Call</span>
                  </a>
                </div>

                {/* Email Direct (Row 2 on Mobile) */}
                <div className="w-full sm:w-auto flex justify-center sm:justify-start">
                  <a
                    href="mailto:hellofycon@gmail.com"
                    className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium text-xs sm:text-sm px-5 py-3 rounded-full shadow-xs hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-emerald-800" />
                    <span>hellofycon@gmail.com</span>
                  </a>
                </div>

              </div>

              {/* Locked Response Note */}
              {/* <div className="pt-2 flex items-center gap-2 text-xs font-mono text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Typical response time: under 4 hours • Mon – Sat</span>
              </div> */}

            </div>

            {/* RIGHT COLUMN: 3D Communication Glass Nodes Graphic */}
            <div className="hidden md:flex lg:col-span-5 relative items-center justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
                
                {/* Orbital Dotted Rings */}
                <div className="absolute inset-0 rounded-full border border-dashed border-emerald-900/20 animate-spin-slow" />
                <div className="absolute inset-8 rounded-full border border-emerald-900/15" />

                {/* Central WhatsApp Node */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 transition-transform duration-300 hover:scale-110 z-20">
                  <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12 fill-white stroke-none" />
                </div>

                {/* Orbiting Glass Node 1: Email (Top Right) */}
                <div className="absolute -top-2 right-4 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg flex items-center justify-center text-rose-500 transition-transform hover:scale-110 z-10">
                  <Mail className="w-6 h-6" />
                </div>

                {/* Orbiting Glass Node 2: Phone (Bottom Right) */}
                <div className="absolute top-4 left-0 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-md flex items-center justify-center text-emerald-800 transition-transform hover:scale-110 z-10">
                  <Phone className="w-5 h-5" />
                </div>

                {/* Orbiting Glass Node 3: Chat Bubble (Bottom Left) */}
                <div className="absolute bottom-2 right-8 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg flex items-center justify-center text-blue-500 transition-transform hover:scale-110 z-10">
                  <MessageSquare className="w-6 h-6" />
                </div>

                {/* Orbiting Glass Node 4: Support (Top Left) */}
                <div className="absolute top-2 left-10 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm flex items-center justify-center text-amber-500 z-10">
                  <MessageSquare className="w-4 h-4" />
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
