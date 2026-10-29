"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

interface CodeGlobeProps {
  className?: string;
}

export const CodeGlobe: React.FC<CodeGlobeProps> = ({ className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1

    // Gentle 3D tilt angles
    setTilt({
      x: -y * 8, // rotateX
      y: x * 10, // rotateY
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center select-none perspective-[1200px] cursor-pointer ${className}`}
    >
      {/* 1. Ambient Radial Glow Behind the Globe */}
      <div className="absolute inset-0 m-auto w-[65%] h-[65%] rounded-full bg-gradient-to-tr from-emerald-600/35 via-teal-400/25 to-cyan-300/15 blur-3xl pointer-events-none -z-10 animate-pulse" />

      {/* 2. Interactive 3D Tilting Card Container */}
      <div
        className="relative flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: isHovered
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`
            : "rotateX(0deg) rotateY(0deg) scale(1)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Layer 1: Animated Outer Orbital Ring System (Behind & Around) */}
        <div className="absolute inset-0 m-auto w-[92%] h-[92%] pointer-events-none -z-0">
          <svg
            className="w-full h-full animate-spin-orbit"
            viewBox="0 0 500 500"
            fill="none"
          >
            {/* Tilted Ellipse 1 */}
            <ellipse
              cx="250"
              cy="250"
              rx="230"
              ry="75"
              transform="rotate(-25 250 250)"
              stroke="rgba(52, 211, 153, 0.4)"
              strokeWidth="1.5"
              strokeDasharray="4 8"
            />
            {/* Orbiting Satellite Data Bead 1 */}
            <circle
              cx="460"
              cy="180"
              r="4.5"
              fill="#34D399"
              filter="drop-shadow(0 0 8px #10B981)"
            />
            <circle
              cx="60"
              cy="310"
              r="3.5"
              fill="#6EE7B7"
              filter="drop-shadow(0 0 6px #34D399)"
            />
          </svg>
        </div>

        {/* Layer 2: Counter-Rotating Secondary Data Ring */}
        <div className="absolute inset-0 m-auto w-[98%] h-[98%] pointer-events-none -z-0">
          <svg
            className="w-full h-full animate-spin-orbit-reverse"
            viewBox="0 0 500 500"
            fill="none"
          >
            {/* Tilted Ellipse 2 */}
            <ellipse
              cx="250"
              cy="250"
              rx="240"
              ry="65"
              transform="rotate(35 250 250)"
              stroke="rgba(103, 232, 249, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
            {/* Orbiting Satellite Data Bead 2 */}
            <circle
              cx="440"
              cy="320"
              r="4"
              fill="#67E8F9"
              filter="drop-shadow(0 0 8px #22D3EE)"
            />
            <circle
              cx="80"
              cy="160"
              r="3"
              fill="#A7F3D0"
              filter="drop-shadow(0 0 6px #6EE7B7)"
            />
          </svg>
        </div>

        {/* Layer 3: The Code Globe Transparent Image with Weightless Float */}
        <div className="animate-float-globe relative z-10 transition-transform duration-500">
          <Image
            src="/code-globe-v2.png"
            alt="Fycon Code Contained World Globe"
            width={1024}
            height={1024}
            priority
            className="w-[340px] sm:w-[460px] md:w-[520px] lg:w-[560px] xl:w-[610px] 2xl:w-[650px] h-auto object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};
