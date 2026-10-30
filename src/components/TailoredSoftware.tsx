"use client";

import React, { useState } from "react";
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
    tags: ["Brand Presence", "SEO & Speed", "Landing Pages"],
    icon: Globe,
    theme: {
      bgGradient: "from-[#FFF5F5] via-[#FFF8F8] to-white",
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
      bgGradient: "from-[#FFF0F5] via-[#FFF6FA] to-white",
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
      bgGradient: "from-[#FFF8F0] via-[#FFFBF5] to-white",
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
    tags: ["Bespoke Systems", "APIs & Automations", "Internal Portals"],
    icon: Cpu,
    theme: {
      bgGradient: "from-[#ECFDF5] via-[#F4FBF7] to-white",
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
      bgGradient: "from-[#F0F7FF] via-[#F6FAFF] to-white",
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
      bgGradient: "from-[#F8F5FF] via-[#FCFAFF] to-white",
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const prevCard = () => {
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  // Touch Swipe Handlers for mobile screens
  const minSwipeDistance = 45;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextCard();
    } else if (isRightSwipe) {
      prevCard();
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-white border-t border-emerald-950/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
            OUR SERVICES
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            What We <span className="text-emerald-900">Offer</span>
          </h2>
        </div>

        {/* Focused 3D Tiered Card Stack Stage with Touch Gestures */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative w-full h-[410px] sm:h-[430px] md:h-[450px] flex items-center justify-center touch-pan-y"
        >
          {SERVICES.map((service, index) => {
            // Calculate relative offset from active card
            let offset = index - activeIndex;
            if (offset < -Math.floor(SERVICES.length / 2)) offset += SERVICES.length;
            if (offset > Math.floor(SERVICES.length / 2)) offset -= SERVICES.length;

            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isFarLeft = offset <= -2;
            const isFarRight = offset >= 2;

            const Icon = service.icon;

            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`absolute transition-all duration-500 ease-out cursor-pointer select-none rounded-3xl p-6 sm:p-7 border flex flex-col justify-between ${
                  isCenter
                    ? "z-30 w-[84%] max-w-[340px] sm:max-w-[360px] md:max-w-[380px] h-[390px] sm:h-[410px] shadow-[0_25px_60px_-15px_rgba(6,78,59,0.25)] border-emerald-900/20 scale-100 opacity-100 translate-x-0"
                    : isLeft
                    ? "z-20 w-[80%] max-w-[320px] sm:max-w-[340px] md:max-w-[350px] h-[360px] sm:h-[380px] -translate-x-[55%] sm:-translate-x-[68%] md:-translate-x-[82%] lg:-translate-x-[92%] scale-90 sm:scale-[0.88] opacity-60 md:opacity-75 shadow-lg border-slate-200 hover:opacity-90"
                    : isRight
                    ? "z-20 w-[80%] max-w-[320px] sm:max-w-[340px] md:max-w-[350px] h-[360px] sm:h-[380px] translate-x-[55%] sm:translate-x-[68%] md:translate-x-[82%] lg:translate-x-[92%] scale-90 sm:scale-[0.88] opacity-60 md:opacity-75 shadow-lg border-slate-200 hover:opacity-90"
                    : isFarLeft
                    ? "z-10 w-[75%] max-w-[300px] h-[330px] -translate-x-[110%] md:-translate-x-[155%] lg:-translate-x-[170%] scale-[0.78] opacity-0 lg:opacity-40 pointer-events-none"
                    : "z-10 w-[75%] max-w-[300px] h-[330px] translate-x-[110%] md:translate-x-[155%] lg:translate-x-[170%] scale-[0.78] opacity-0 lg:opacity-40 pointer-events-none"
                } bg-gradient-to-b ${service.theme.bgGradient}`}
              >
                <div>
                  {/* Top Bar: Icon Squircle + Category Pill */}
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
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
                    className="text-2xl font-bold text-slate-900 mb-2.5 tracking-tight"
                    style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 min-h-[46px]">
                    {service.description}
                  </p>

                  {/* Tags Row */}
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag, tagIndex) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-full ${service.theme.pillBg} ${service.theme.pillColor} ${
                          tagIndex === 2 ? "hidden sm:inline-block" : ""
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-4">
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
            );
          })}
        </div>

        {/* Bottom Centered Carousel Navigation Arrows (Matching Reference Image) */}
        <div className="flex items-center justify-center gap-4 mt-8 md:mt-10">
          <button
            onClick={prevCard}
            className="w-12 h-12 rounded-full bg-white border border-slate-300 text-slate-800 hover:border-emerald-900 hover:text-emerald-950 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md"
            aria-label="Previous service"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextCard}
            className="w-12 h-12 rounded-full bg-white border border-slate-300 text-slate-800 hover:border-emerald-900 hover:text-emerald-950 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md"
            aria-label="Next service"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
