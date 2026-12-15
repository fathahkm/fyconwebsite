import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  bareOnMobile?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  showWordmark = true,
  bareOnMobile = false,
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Approved Fycon favicon squircle badge */}
      <div className="relative w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-2xl bg-white overflow-hidden shadow-sm border border-emerald-950/10 transition-transform duration-200 hover:scale-105">
        <Image
          src="/favicon_io/apple-touch-icon.png"
          alt="fycon logo"
          width={44}
          height={44}
          className="w-full h-full object-contain scale-[1.15]"
          priority
        />
      </div>

      {showWordmark && (
        <span
          className="text-2xl font-bold tracking-tight text-[#055144]"
          style={{ fontFamily: "var(--font-acme), Acme, sans-serif" }}
        >
          fycon
        </span>
      )}
    </div>
  );
};
