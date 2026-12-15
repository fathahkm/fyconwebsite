"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // Kick off smooth progress fill on next frame
    const raf = requestAnimationFrame(() => {
      setProgress(100);
    });

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 850);

    const unmountTimer = setTimeout(() => {
      setMounted(false);
    }, 1350);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting
          ? "opacity-0 -translate-y-2 pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        {/* Minimal Brand Mark */}
        <div className="relative w-11 h-11 flex items-center justify-center animate-pulse">
          <Image
            src="/fy-bare-logo.png"
            alt="Fycon"
            width={44}
            height={44}
            className="w-full h-full object-contain"
            priority
          />
        </div>

        {/* Precision Hairline Progress Track */}
        <div className="w-28 h-[2px] bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#055144] rounded-full transition-[width] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

