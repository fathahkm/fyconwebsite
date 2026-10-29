import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900">
      <header className="p-6">
        <Link href="/" className="inline-flex items-center">
          <Logo />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase mb-2">
          404 — PAGE NOT FOUND
        </span>
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
        >
          Lost in cyberspace?
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#064E3B] hover:bg-[#065F46] text-white font-medium text-sm px-6 py-3 rounded-full transition-all shadow-md hover:-translate-y-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
      </main>

      <footer className="p-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Fycon. All rights reserved.
      </footer>
    </div>
  );
}

