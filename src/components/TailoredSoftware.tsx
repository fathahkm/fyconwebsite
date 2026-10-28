"use client";

import React, { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  ShoppingBag,
  Sparkles,
  Smartphone,
  MapPin,
  Cpu,
  ArrowRight,
} from "lucide-react";

interface ServiceCard {
  id: string;
  categoryTag: string;
  title: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  theme: {
    bgGradient: string;
    iconBg: string;
    iconColor: string;
    tagBg: string;
    tagColor: string;
    pillBg: string;
    pillColor: string;
    buttonColor: string;
    arrowBg: string;
    arrowColor: string;
  };
}

const SERVICES: ServiceCard[] = [
  {
    id: "business-websites",
    categoryTag: "BUSINESS WEBSITE",
    title: "Business Websites",
    description: "Fast, modern, and conversion-focused websites engineered to build brand credibility and win clients.",
    tags: ["Brand Presence", "Landing Pages", "SEO & Speed"],
    icon: Globe,
    theme: {
      bgGradient: "from-[#FFF5F5] via-[#FFF8F8] to-[#FFFDF9]",
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
      tagBg: "bg-rose-50 border border-rose-200/50",
      tagColor: "text-rose-700",
      pillBg: "bg-rose-100/50",
      pillColor: "text-rose-800",
      buttonColor: "text-rose-700",
      arrowBg: "bg-rose-100",
      arrowColor: "text-rose-700",
    },
  },
  {
    id: "wedding-websites",
    categoryTag: "CELEBRATION",
    title: "Wedding Websites",
    description: "Bespoke digital invitations, custom RSVP tracking, interactive itineraries, and photo memory galleries.",
    tags: ["Digital Invites", "RSVP Tracker", "Event Schedules"],
    icon: Sparkles,
    theme: {
      bgGradient: "from-[#FFF0F5] via-[#FFF6FA] to-[#FFFDF9]",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600",
      tagBg: "bg-pink-50 border border-pink-200/50",
      tagColor: "text-pink-700",
      pillBg: "bg-pink-100/50",
      pillColor: "text-pink-800",
      buttonColor: "text-pink-700",
      arrowBg: "bg-pink-100",
      arrowColor: "text-pink-700",
    },
  },
  {
    id: "ecommerce",
    categoryTag: "E-COMMERCE",
    title: "E-commerce",
    description: "Online stores with seamless checkout flows, secure payment gateways, and automated inventory management.",
    tags: ["Payments", "Cart Flow", "Inventory Control"],
    icon: ShoppingBag,
    theme: {
      bgGradient: "from-[#FFF8F0] via-[#FFFBF5] to-[#FFFDF9]",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      tagBg: "bg-amber-50 border border-amber-200/50",
      tagColor: "text-amber-700",
      pillBg: "bg-amber-100/50",
      pillColor: "text-amber-800",
      buttonColor: "text-amber-800",
      arrowBg: "bg-amber-100",
      arrowColor: "text-amber-800",
    },
  },
  {
    id: "custom-software",
    categoryTag: "CUSTOM SOFTWARE",
    title: "Custom Software",
    description: "End-to-end bespoke software solutions, internal management portals, and automated operations.",
    tags: ["Bespoke Systems", "Internal Portals", "APIs & Automations"],
    icon: Cpu,
    theme: {
      bgGradient: "from-[#ECFDF5] via-[#F4FBF7] to-[#FFFDF9]",
      iconBg: "bg-emerald-200/60",
      iconColor: "text-emerald-900",
      tagBg: "bg-emerald-100/60 border border-emerald-300/50",
      tagColor: "text-emerald-900",
      pillBg: "bg-emerald-100/60",
      pillColor: "text-emerald-950",
      buttonColor: "text-emerald-950",
      arrowBg: "bg-emerald-200/60",
      arrowColor: "text-emerald-950",
    },
  },
  {
    id: "mobile-apps",
    categoryTag: "MOBILE APP",
    title: "Mobile Applications",
    description: "Smooth, intuitive Android and iOS apps crafted for high engagement, performance, and everyday utility.",
    tags: ["Android", "iOS", "Cross Platform"],
    icon: Smartphone,
    theme: {
      bgGradient: "from-[#F0F7FF] via-[#F6FAFF] to-[#FFFDF9]",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      tagBg: "bg-blue-50 border border-blue-200/50",
      tagColor: "text-blue-700",
      pillBg: "bg-blue-100/50",
      pillColor: "text-blue-800",
      buttonColor: "text-blue-800",
      arrowBg: "bg-blue-100",
      arrowColor: "text-blue-800",
    },
  },
  {
    id: "google-business-profile",
    categoryTag: "LOCAL VISIBILITY",
    title: "Google Business Profile",
    description: "Profile setup, local map pack optimization, and customer review management to drive direct calls and visits.",
    tags: ["Local SEO", "Maps Ranking", "Direct Calls"],
    icon: MapPin,
    theme: {
      bgGradient: "from-[#F8F5FF] via-[#FCFAFF] to-[#FFFDF9]",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      tagBg: "bg-purple-50 border border-purple-200/50",
      tagColor: "text-purple-700",
      pillBg: "bg-purple-100/50",
      pillColor: "text-purple-800",
      buttonColor: "text-purple-800",
      arrowBg: "bg-purple-100",
      arrowColor: "text-purple-800",
    },
  },
];

export const TailoredSoftware: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      const scrollAmount = window.innerWidth < 768 ? carouselRef.current.clientWidth : 360;
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const scrollAmount = window.innerWidth < 768 ? carouselRef.current.clientWidth : 360;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-emerald-950/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header with Carousel Navigation Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
              OUR SERVICES
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2 max-w-xl"
              style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
            >
              Need something built <span className="text-emerald-900">specifically for you?</span>
            </h2>
            {/* CRITICAL RULE: NO paragraph below heading */}
          </div>

          {/* Carousel Arrows (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={scrollLeft}
              className="w-11 h-11 rounded-full bg-slate-200/60 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 flex items-center justify-center transition-all duration-200 active:scale-95"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={scrollRight}
              className="w-11 h-11 rounded-full bg-slate-900 hover:bg-emerald-900 text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Wrapper with Mobile Floating Arrow */}
        <div className="relative">
          {/* Mobile Floating Right Scroll Arrow - Vertically Centered */}
          <button
            onClick={scrollRight}
            className="md:hidden absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-emerald-900 hover:bg-emerald-950 text-white flex items-center justify-center shadow-xl border border-emerald-800/40 active:scale-95 backdrop-blur-md"
            aria-label="Next card"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Scrolling Carousel Container */}
          <div
            ref={carouselRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pb-8 -mx-6 px-6 sm:-mx-8 sm:px-8 no-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="w-full md:w-[300px] lg:w-[340px] shrink-0 snap-center flex justify-center"
                >
                  <div
                    className={`w-full max-w-[310px] sm:max-w-[340px] md:max-w-none bg-gradient-to-b ${service.theme.bgGradient} rounded-3xl p-7 border border-emerald-950/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 min-h-[380px]`}
                  >
                    <div>
                      {/* Top Bar: Icon Squircle + Category Pill */}
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`w-12 h-12 rounded-2xl ${service.theme.iconBg} ${service.theme.iconColor} flex items-center justify-center shadow-xs`}
                        >
                          <Icon className="w-6 h-6 stroke-[2]" />
                        </div>

                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${service.theme.tagBg} ${service.theme.tagColor}`}
                        >
                          {service.categoryTag}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className="text-2xl font-bold text-slate-900 mb-3 tracking-tight"
                        style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
                      >
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 min-h-[48px]">
                        {service.description}
                      </p>

                      {/* Tags Row */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-1 text-[11px] font-medium rounded-full ${service.theme.pillBg} ${service.theme.pillColor}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Button */}
                    <div>
                      <a
                        href="#contact"
                        className="w-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/80 px-5 py-3 rounded-full flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-200 group"
                      >
                        <span className={`text-xs sm:text-sm font-bold ${service.theme.buttonColor}`}>
                          Get Started
                        </span>
                        <div
                          className={`w-7 h-7 rounded-full ${service.theme.arrowBg} ${service.theme.arrowColor} flex items-center justify-center transition-transform group-hover:translate-x-0.5`}
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
