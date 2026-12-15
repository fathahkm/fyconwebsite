"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Mail, Phone, Instagram } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#03332B] text-slate-300 pt-8 lg:pt-12 pb-12 lg:pb-12 relative overflow-hidden">
      
      {/* Large Subtle FYCON Background Watermark */}
      <div className="absolute inset-0 flex items-end lg:items-center justify-center pointer-events-none overflow-hidden -z-0">
        <span
          className="text-[110px] sm:text-[220px] lg:text-[320px] font-black text-white/[0.03] tracking-widest uppercase select-none leading-[0.8] lg:leading-none"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          FYCON
        </span>
      </div>

      {/* =========================================================================
          1. MOBILE & TABLET FOOTER (< lg): CLEAN STUDIO LAYOUT
          ========================================================================= */}
      <div className="lg:hidden max-w-md mx-auto px-5 relative z-10 space-y-7">
        
        {/* Brand Row + Instagram & Email Icons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white overflow-hidden p-0.5 border border-white/20 shadow-sm">
              <Image
                src="/favicon_io/apple-touch-icon.png"
                alt="fycon logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <span
              className="text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
            >
              fycon
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/fycon.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 active:bg-white/20 text-white flex items-center justify-center border border-white/10 transition-colors"
              aria-label="Instagram (@fycon.in)"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="mailto:hellofycon@gmail.com"
              className="w-9 h-9 rounded-full bg-white/10 active:bg-white/20 text-white flex items-center justify-center border border-white/10 transition-colors"
              aria-label="Email Fycon"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Clean 2-Column Navigation */}
        <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/10">
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-semibold tracking-[0.2em] text-emerald-300 uppercase">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200/90">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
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
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-semibold tracking-[0.2em] text-emerald-300 uppercase">
              LEGAL
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200/90">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center text-xs text-slate-400">
          © 2026 Fycon. All rights reserved.
        </div>

      </div>

      {/* =========================================================================
          2. DESKTOP FOOTER (lg+): CLEAN 2-ZONE STUDIO GRID
          ========================================================================= */}
      <div className="hidden lg:block max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Left: Brand & Direct Channels */}
          <div className="col-span-5 space-y-5">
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

            {/* Social & Contact Icons */}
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

          {/* Right: 3-Column Navigation */}
          <div className="col-span-7 grid grid-cols-3 gap-8">
            
            {/* Services */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                SERVICES
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300/80">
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

            {/* Studio */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                STUDIO
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300/80">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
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
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                LEGAL
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300/80">
                <li>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex items-center justify-between text-xs text-slate-400">
          <div>© 2026 Fycon. All rights reserved.</div>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
