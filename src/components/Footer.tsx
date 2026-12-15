"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Mail, Phone, Instagram } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#03332B] text-slate-300 pt-10 sm:pt-12 pb-10 relative overflow-hidden">
      
      {/* Large Subtle FYCON Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden -z-0">
        <span
          className="text-[140px] sm:text-[220px] lg:text-[320px] font-black text-white/[0.03] tracking-widest uppercase select-none leading-none"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          FYCON
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand & Direct Channels */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white overflow-hidden p-0.5 border border-white/20 shadow-sm">
                <Image
                  src="/favicon_io/apple-touch-icon.png"
                  alt="fycon logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <span
                className="text-2xl font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
              >
                fycon
              </span>
            </div>

            <p className="text-slate-300/80 text-sm max-w-sm leading-relaxed">
              Independent software studio building tailored websites, web applications, and custom systems.
            </p>

            {/* Real, Working Contact Links Only */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:hellofycon@gmail.com"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Email Fycon"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917306164334"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="WhatsApp Fycon"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:7306164334"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Call Fycon"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/fycon.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Instagram (@fycon.in)"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6">
            
            {/* Services */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                SERVICES
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300/80">
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    Websites
                  </a>
                </li>
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    Wedding Sites
                  </a>
                </li>
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    E-commerce
                  </a>
                </li>
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    Custom Software
                  </a>
                </li>
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    Mobile Apps
                  </a>
                </li>
                <li>
                  <a href="/#services" className="hover:text-white transition-colors">
                    Google Profile
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                STUDIO
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300/80">
                <li>
                  <Link href="/#services" className="hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="hover:text-white transition-colors">
                    How We Work
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                LEGAL
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300/80">
                <li>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

          </div>

          {/* Col 3: Direct Contact Card (Replaces mock newsletter form) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white">Direct Contact</h4>
            <p className="text-xs text-slate-300/80 leading-relaxed">
              Have a requirement ready? Message or email us directly to start.
            </p>

            <div className="space-y-2.5">
              <a
                href="https://wa.me/917306164334"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-medium text-white transition-colors group"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:hellofycon@gmail.com"
                className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors group"
              >
                <span>hellofycon@gmail.com</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© 2026 Fycon. All rights reserved.</div>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
