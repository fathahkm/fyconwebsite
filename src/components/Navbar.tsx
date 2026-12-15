"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { ArrowRight, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3.5 sm:py-5 ${
        scrolled ? "bg-white/85 backdrop-blur-md border-b border-emerald-950/5 shadow-xs" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Logo Squircle Badge */}
        <Link href="/" className="flex items-center group focus:outline-none" aria-label="Fycon Home">
          <Logo showWordmark={false} />
        </Link>

        {/* Center Floating Glassmorphism Navigation Box Specifically for Links */}
        <nav className="hidden md:flex items-center bg-white/70 backdrop-blur-xl border border-white/80 ring-1 ring-[#055144]/10 px-6 py-2 rounded-full shadow-[0_8px_32px_0_rgba(5,81,68,0.08)] gap-7 transition-all duration-300 hover:bg-white/85 hover:shadow-[0_12px_36px_0_rgba(5,81,68,0.12)]">
          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-[#055144] hover:text-[#076858] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-[#055144] transition-colors"
          >
            About
          </Link>
          <Link
            href="/#services"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-[#055144] transition-colors"
          >
            Services
          </Link>
          <Link
            href="/#process"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-[#055144] transition-colors"
          >
            How We Work
          </Link>
          <Link
            href="/#contact"
            className="text-xs sm:text-sm font-medium text-slate-700 hover:text-[#055144] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA Button ("Get Started") */}
        <div className="hidden md:flex items-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-[#055144] hover:bg-[#076858] text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-100/80 hover:bg-slate-200/70 text-[#055144] focus:outline-none transition-colors active:scale-95"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Glassmorphic Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-5 mt-2 bg-white/90 backdrop-blur-xl border border-white/80 shadow-2xl rounded-2xl p-6 space-y-3 animate-in slide-in-from-top-2 duration-200 ring-1 ring-emerald-950/10">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#055144] hover:text-[#076858] py-1.5"
          >
            Home
          </Link>
          <Link
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-[#055144] py-1.5"
          >
            About
          </Link>
          <Link
            href="/#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-[#055144] py-1.5"
          >
            Services
          </Link>
          <Link
            href="/#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-[#055144] py-1.5"
          >
            How We Work
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-[#055144] py-1.5"
          >
            Contact
          </Link>
          <div className="pt-2">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full bg-[#055144] hover:bg-[#076858] text-white text-sm font-medium px-5 py-3 rounded-full transition-all shadow-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
