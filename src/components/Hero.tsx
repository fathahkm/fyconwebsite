"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Search, Bell, Plus, TrendingUp, Car, Sparkles, CheckCircle2, ChevronDown, Check } from "lucide-react";

const SERVICE_OPTIONS = [
  { label: "Foam Wash", price: "₹450", tag: "Popular" },
  { label: "Underbody Wash", price: "₹650" },
  { label: "Interior Cleaning", price: "₹1,200" },
  { label: "Full Detail Package", price: "₹2,400", tag: "Best Value" },
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedService, setSelectedService] = useState("Foam Wash");
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState("KL-11-CE-5560");
  const [ticketCreated, setTicketCreated] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServiceDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketCreated(true);
    setTimeout(() => setTicketCreated(false), 3000);
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#FAF9F5] via-[#FAF6F0] to-[#FAF9F5]">
      {/* Background Soft Glow Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] lg:w-[1000px] h-[350px] lg:h-[500px] bg-gradient-to-tr from-emerald-100/40 via-amber-50/60 to-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* ==================================================================== */}
        {/* MOBILE & TABLET LAYOUT (< lg screens)                                */}
        {/* ==================================================================== */}
        <div className="block lg:hidden max-w-xl mx-auto space-y-6 sm:space-y-8 text-center pt-2">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-950/5 border border-emerald-950/10 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-emerald-950">
            <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse" />
            <span>Independent Software Brand</span>
          </div>

          {/* Headline */}
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.18]"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            Software built around <br />
            <span className="text-emerald-900">the way you work.</span>
          </h1>

          {/* Supporting Description */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto">
            From ready-to-use digital products to custom software, Fycon builds practical solutions around your requirements.
          </p>

          {/* Side-by-Side CTA Buttons */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm mx-auto pt-1">
            <a
              href="#products"
              className="bg-[#064E3B] hover:bg-[#065F46] text-white font-medium text-xs sm:text-sm py-3 px-3 rounded-full shadow-sm text-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center truncate"
            >
              Digital Products
            </a>

            <a
              href="#custom-solutions"
              className="bg-white border border-emerald-950/15 text-[#0F172A] hover:bg-slate-50 font-medium text-xs sm:text-sm py-3 px-3 rounded-full shadow-sm text-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center truncate"
            >
              Custom Solutions
            </a>
          </div>

          {/* Landscape / Horizontal Tablet-like Washify Dashboard Visual */}
          <div className="pt-4 sm:pt-6">
            <div className="bg-slate-900 rounded-2xl p-1.5 sm:p-2 shadow-xl border border-slate-800/60 mx-auto text-left">
              
              {/* Dashboard Inner Shell */}
              <div className="bg-white rounded-xl overflow-hidden text-slate-800 text-[10px] sm:text-xs shadow-inner">
                
                {/* Header Bar */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 bg-slate-50/70">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-emerald-900 flex items-center justify-center text-white text-[9px] font-bold">
                      W
                    </div>
                    <span className="font-bold text-slate-900 text-xs tracking-tight">Washify</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-50 text-emerald-900 border border-emerald-900/10 rounded-full px-2 py-0.5 text-[9px] font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      Live Business
                    </div>
                    <div className="w-5 h-5 rounded-full bg-emerald-900 text-white font-semibold flex items-center justify-center text-[9px]">
                      W
                    </div>
                  </div>
                </div>

                {/* Main Compact Content Area */}
                <div className="p-3 space-y-2.5 bg-slate-50/40">
                  
                  {/* Top 3 Stat Cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                      <div className="text-[9px] text-slate-400 font-medium truncate">Total Revenue</div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">₹ 12,480</div>
                      <div className="text-[8px] text-emerald-600 font-semibold">▲ 12%</div>
                    </div>

                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                      <div className="text-[9px] text-slate-400 font-medium truncate">Served Today</div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">28</div>
                      <div className="text-[8px] text-emerald-600 font-semibold">▲ 8%</div>
                    </div>

                    <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-2xs">
                      <div className="text-[9px] text-slate-400 font-medium truncate">In Queue</div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">6</div>
                      <div className="text-[8px] text-slate-400 font-semibold">Active</div>
                    </div>
                  </div>

                  {/* Live Vehicle Queue Table */}
                  <div className="bg-white p-2.5 rounded-lg border border-slate-100 shadow-2xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 text-[10px]">Live Vehicle Queue</span>
                      <span className="text-[8px] text-emerald-800 font-semibold">Active Bays</span>
                    </div>

                    <div className="overflow-hidden">
                      <table className="w-full text-left text-[9px]">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400">
                            <th className="pb-1 font-medium">Vehicle</th>
                            <th className="pb-1 font-medium">Service</th>
                            <th className="pb-1 font-medium text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          <tr>
                            <td className="py-1 font-semibold text-slate-800">KL-11-CE-5560</td>
                            <td className="py-1 text-slate-500">Foam Wash</td>
                            <td className="py-1 text-right">
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[8px]">
                                Bay 2 Active
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-1 font-semibold text-slate-800">KL-07-BZ-1090</td>
                            <td className="py-1 text-slate-500">Interior Clean</td>
                            <td className="py-1 text-right">
                              <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[8px]">
                                Ready
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

        {/* ==================================================================== */}
        {/* DESKTOP LAYOUT (lg screens) - LOCKED UNTOUCHED APPROVED DESIGN       */}
        {/* ==================================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Copy & CTAs */}
          <div className="lg:col-span-5 space-y-8 text-left z-10">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-950/5 border border-emerald-950/10 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-emerald-950">
              <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse" />
              <span>Independent Software Brand</span>
            </div>

            {/* Locked Headline */}
            <h1
              className="text-6xl font-bold tracking-tight text-slate-900 leading-[1.12]"
              style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
            >
              Software built around <br />
              <span className="text-emerald-900">the way you work.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              From ready-to-use digital products to custom software, Fycon builds practical solutions around your requirements.
            </p>

            {/* CTAs */}
            <div className="flex flex-row items-center gap-4 pt-2">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-medium text-base px-6 py-3.5 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              >
                <span>Explore Digital Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#custom-solutions"
                className="inline-flex items-center justify-center gap-2.5 bg-white/80 hover:bg-white text-emerald-950 border border-emerald-950/15 font-medium text-base px-6 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Build a Custom Solution</span>
                <ArrowRight className="w-4 h-4 text-emerald-800 shrink-0" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Washify Dashboard Mockup */}
          <div className="lg:col-span-7 relative">
            <div className="perspective-container relative">
              
              {/* Outer 3D Canvas Shell */}
              <div className="hero-dashboard-3d bg-slate-900 rounded-2xl p-1.5 shadow-2xl border border-slate-700/50">
                
                {/* Main Dashboard Window */}
                <div className="bg-white rounded-xl overflow-hidden shadow-inner text-slate-800 text-xs">
                  
                  {/* Dashboard Header Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/60">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-emerald-900 flex items-center justify-center text-white text-[10px] font-bold">
                        W
                      </div>
                      <span className="font-bold text-slate-900 text-sm tracking-tight">Washify</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative flex items-center bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-slate-400 w-44">
                        <Search className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        <span className="text-[11px]">Search vehicles, clients...</span>
                      </div>
                      <div className="relative p-1 rounded-md text-slate-500 hover:bg-slate-200/50">
                        <Bell className="w-3.5 h-3.5" />
                        <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      </div>
                      <div className="w-6 h-6 rounded-full bg-emerald-900 text-white font-semibold flex items-center justify-center text-[10px]">
                        W
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Body Grid */}
                  <div className="flex min-h-[340px]">
                    
                    {/* Left Sidebar */}
                    <div className="w-36 bg-slate-50/80 border-r border-slate-100 p-2 space-y-1">
                      {["Dashboard", "Billing", "Vehicles", "Customers", "Services", "Expenses", "Reports", "Settings"].map(
                        (item) => (
                          <button
                            key={item}
                            onClick={() => setActiveTab(item)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all ${
                              activeTab === item
                                ? "bg-emerald-900 text-white shadow-sm"
                                : "text-slate-600 hover:bg-slate-200/50"
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 p-4 space-y-4 bg-slate-50/30">
                      
                      {/* Metric Stat Pills */}
                      <div className="grid grid-cols-4 gap-2.5">
                        <div className="bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs">
                          <span className="text-[10px] text-slate-400 font-medium">Total Revenue</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="font-bold text-slate-900 text-sm">₹ 12,480</span>
                            <span className="text-[9px] text-emerald-600 font-semibold flex items-center">▲ 12%</span>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs">
                          <span className="text-[10px] text-slate-400 font-medium">Served Today</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="font-bold text-slate-900 text-sm">28</span>
                            <span className="text-[9px] text-emerald-600 font-semibold flex items-center">▲ 8%</span>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs">
                          <span className="text-[10px] text-slate-400 font-medium">In Queue</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="font-bold text-slate-900 text-sm">6</span>
                            <span className="text-[9px] text-slate-400 font-semibold">0%</span>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs">
                          <span className="text-[10px] text-slate-400 font-medium">Customer Rating</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="font-bold text-slate-900 text-sm">4.8</span>
                            <span className="text-[9px] text-amber-500 font-semibold">★ 5.0</span>
                          </div>
                        </div>
                      </div>

                      {/* Split Data View */}
                      <div className="grid grid-cols-3 gap-3">
                        
                        {/* Live Vehicle Queue Table */}
                        <div className="col-span-2 bg-white p-3 rounded-lg border border-slate-100 shadow-xs space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800 text-[11px]">Live Vehicle Queue</span>
                            <span className="text-[10px] text-emerald-800 font-semibold cursor-pointer hover:underline">
                              View All →
                            </span>
                          </div>

                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-[10px]">
                              <thead>
                                <tr className="border-b border-slate-100 text-slate-400">
                                  <th className="pb-1 font-medium">Vehicle</th>
                                  <th className="pb-1 font-medium">Service</th>
                                  <th className="pb-1 font-medium">Status</th>
                                  <th className="pb-1 font-medium text-right">Bill</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-50">
                                <tr>
                                  <td className="py-1.5 font-semibold text-slate-800">KL-11-CE-5560</td>
                                  <td className="py-1.5 text-slate-500">Foam + Underbody</td>
                                  <td className="py-1.5">
                                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[9px]">
                                      Bay 2 Active
                                    </span>
                                  </td>
                                  <td className="py-1.5 text-right font-medium text-slate-800">₹850</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 font-semibold text-slate-800">KL-11-CE-5560</td>
                                  <td className="py-1.5 text-slate-500">Interior Deep Clean</td>
                                  <td className="py-1.5">
                                    <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[9px]">
                                      Ready Pickup
                                    </span>
                                  </td>
                                  <td className="py-1.5 text-right font-medium text-slate-800">₹1,200</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 font-semibold text-slate-800">KL-11-CE-5560</td>
                                  <td className="py-1.5 text-slate-500">Teflon Seal & Wash</td>
                                  <td className="py-1.5">
                                    <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold text-[9px]">
                                      In Queue
                                    </span>
                                  </td>
                                  <td className="py-1.5 text-right font-medium text-slate-800">₹2,400</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Revenue Bar Chart Widget */}
                        <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-xs flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 font-medium">Revenue</span>
                            <div className="text-base font-bold text-slate-900 mt-0.5">₹ 38,420</div>
                            <span className="text-[9px] text-emerald-600 font-semibold">▲ 16% this week</span>
                          </div>

                          {/* Mini Bar Chart */}
                          <div className="flex items-end gap-1.5 h-16 pt-2">
                            <div className="flex-1 bg-emerald-100 rounded-t h-[40%]" />
                            <div className="flex-1 bg-emerald-200 rounded-t h-[65%]" />
                            <div className="flex-1 bg-emerald-300 rounded-t h-[50%]" />
                            <div className="flex-1 bg-emerald-400 rounded-t h-[80%]" />
                            <div className="flex-1 bg-emerald-500 rounded-t h-[60%]" />
                            <div className="flex-1 bg-emerald-700 rounded-t h-[95%]" />
                            <div className="flex-1 bg-emerald-900 rounded-t h-[75%]" />
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              </div>

              {/* FOREGROUND FLOATING CARD 1: Interactive New Job Ticket Form (Bottom Left) */}
              <div className="absolute -bottom-6 left-10 z-20 w-72 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-emerald-950/10 transition-transform duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                  <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 text-emerald-800" />
                    New Job Ticket
                  </span>
                  <button className="w-5 h-5 rounded-full bg-emerald-900 text-white flex items-center justify-center">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <form onSubmit={handleCreateTicket} className="space-y-2.5">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Vehicle Number
                    </label>
                    <input
                      type="text"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                    />
                  </div>

                  {/* Custom Styled Service Package Dropdown */}
                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Service Package
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                      className="w-full bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs text-slate-800 flex items-center justify-between focus:outline-none focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/20 transition-all text-left"
                    >
                      <span className="font-medium text-slate-800 truncate">
                        {selectedService}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 shrink-0 ml-1.5 ${
                          isServiceDropdownOpen ? "rotate-180 text-emerald-800" : ""
                        }`}
                      />
                    </button>

                    {/* Custom Options List */}
                    {isServiceDropdownOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1 bg-white/95 backdrop-blur-md border border-emerald-950/15 rounded-lg shadow-xl z-50 py-1 overflow-hidden transition-all duration-150">
                        {SERVICE_OPTIONS.map((option) => {
                          const isSelected = selectedService === option.label;
                          return (
                            <button
                              key={option.label}
                              type="button"
                              onClick={() => {
                                setSelectedService(option.label);
                                setIsServiceDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 text-xs flex items-center justify-between transition-colors ${
                                isSelected
                                  ? "bg-emerald-50 text-emerald-950 font-semibold border-l-2 border-emerald-800"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-emerald-900"
                              }`}
                            >
                              <div className="flex items-center gap-1.5 truncate">
                                <div
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    isSelected ? "bg-emerald-700" : "bg-slate-300"
                                  }`}
                                />
                                <span className="truncate">{option.label}</span>
                                {option.tag && (
                                  <span className="text-[9px] px-1 py-0.2 bg-emerald-100/80 text-emerald-800 rounded font-medium shrink-0">
                                    {option.tag}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                <span className="text-[10px] text-slate-400 font-medium">{option.price}</span>
                                {isSelected && <Check className="w-3 h-3 text-emerald-800 shrink-0" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-1 bg-emerald-900 hover:bg-emerald-800 text-white font-medium text-xs py-2 rounded-md transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    {ticketCreated ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Ticket Issued!</span>
                      </>
                    ) : (
                      <span>Create Ticket</span>
                    )}
                  </button>
                </form>
              </div>

              {/* FOREGROUND FLOATING CARD 2: Analytics Summary Card (Bottom Right) */}
              <div className="absolute -bottom-4 -right-6 z-20 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl border border-emerald-950/10 flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-base">42</span>
                    <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                      ▲ 8%
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">Vehicles Today</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
