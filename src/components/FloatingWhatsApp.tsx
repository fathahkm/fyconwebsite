"use client";

import React from "react";

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/917306164334"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 group flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] hover:shadow-[0_14px_32px_-6px_rgba(37,211,102,0.65)] hover:-translate-y-1 active:scale-95 transition-all duration-200"
    >
      {/* Official WhatsApp Colored Icon Mark */}
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-white"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75c1.88 1.03 4 1.57 6.23 1.57h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.71 12.71 0 0 0 16.004 3.2zm7.46 18.23c-.31.88-1.82 1.69-2.52 1.79-.65.1-1.47.14-2.37-.15-.55-.17-1.25-.41-2.15-.8-3.78-1.63-6.24-5.44-6.43-5.69-.19-.25-1.53-2.04-1.53-3.89 0-1.85.97-2.76 1.31-3.14.34-.38.75-.47 1-.47.25 0 .5 0 .72.01.23.01.54-.09.85.65.31.75 1.07 2.61 1.16 2.8.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.09.22-.25.94-1.1 1.19-1.48.25-.38.5-.31.85-.19.34.13 2.19 1.03 2.57 1.22.38.19.63.28.72.44.09.16.09.91-.22 1.79z" />
      </svg>
    </a>
  );
};
