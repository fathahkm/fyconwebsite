import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "", showWordmark = true }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Approved Fycon logo image */}
      <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-white overflow-hidden shadow-xs border border-emerald-950/10">
        <Image
          src="/logo.png"
          alt="fycon logo"
          width={32}
          height={32}
          className="w-full h-full object-contain p-0.5"
          priority
        />
      </div>

      {showWordmark && (
        <span
          className="text-2xl font-bold tracking-tight text-emerald-950"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          fycon
        </span>
      )}
    </div>
  );
};
