"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Facebook, Instagram, MessageCircle, Mail, CheckCircle2, Loader2 } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail("");
      
      // Reset success message after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1000);
  };

  return (
    <footer className="bg-[#022C22] text-slate-300 pt-20 pb-10 relative overflow-hidden">
      
      {/* Large Subtle FYCON Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden -z-0">
        <span
          className="text-[140px] sm:text-[220px] lg:text-[320px] font-black text-emerald-900/15 tracking-widest uppercase select-none leading-none"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          FYCON
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-emerald-900/60">
          
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white overflow-hidden p-0.5 border border-white/20">
                <Image
                  src="/logo.png"
                  alt="fycon logo"
                  width={32}
                  height={32}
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

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Turning ideas into practical software solutions.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="mailto:hellofycon@gmail.com"
                className="w-9 h-9 rounded-full bg-emerald-900/40 hover:bg-emerald-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-emerald-800/40"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917306164334"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-900/40 hover:bg-emerald-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-emerald-800/40"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-900/40 hover:bg-emerald-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-emerald-800/40"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-900/40 hover:bg-emerald-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-emerald-800/40"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (Services, Company, Support) */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6">
            
            {/* Services */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                SERVICES
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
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
              <h4 className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                COMPANY
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li>
                  <Link href="/#about" className="hover:text-white transition-colors">
                    About Fycon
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
                <li>
                  <Link href="/#contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                SUPPORT
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li>
                  <Link href="/#contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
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

          {/* Col 3: Subscribe Box */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white">Subscribe to Updates</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get the latest insights, product updates and tech articles.
            </p>

            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={isSubmitting || isSuccess}
                required
                className="w-full bg-emerald-950/80 border border-emerald-800/60 rounded-full px-4 py-2.5 pr-11 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-white flex items-center justify-center transition-all shadow-sm ${
                  isSuccess ? "bg-emerald-500" : "bg-emerald-700 hover:bg-emerald-600 disabled:opacity-80"
                }`}
                aria-label="Subscribe"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isSuccess ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
            
            {/* Success Message Popup */}
            {isSuccess && (
              <p className="text-xs text-emerald-400 mt-2 animate-in fade-in slide-in-from-bottom-1">
                Thanks for subscribing!
              </p>
            )}
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© 2026 Fycon. All rights reserved.</div>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
