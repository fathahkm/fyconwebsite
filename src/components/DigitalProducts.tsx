"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  tags: string[];
  image: string;
  isPrimaryButton: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: "washify",
    name: "Washify",
    description: "Water service station management software.",
    tags: ["Service", "Billing", "Customers"],
    image: "/product-washify.png",
    isPrimaryButton: true,
  },
  {
    id: "salonglow",
    name: "SalonGlow",
    description: "Salon management software for modern salons.",
    tags: ["Bookings", "Customers", "Staff"],
    image: "/product-salonglow.png",
    isPrimaryButton: false,
  },
  {
    id: "persona",
    name: "Persona",
    description: "Personal account tracker for income, expenses and amounts owed.",
    tags: ["Income", "Expenses", "Accounts"],
    image: "/product-persona.png",
    isPrimaryButton: true,
  },
  {
    id: "shop-management",
    name: "Shop Management",
    description: "Service and sales shop management software.",
    tags: ["Sales", "Service", "Inventory"],
    image: "/product-shop-management.png",
    isPrimaryButton: false,
  },
];

export const DigitalProducts: React.FC = () => {
  return (
    <section id="products" className="py-20 md:py-28 bg-[#FAF9F5] border-t border-emerald-950/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-bold tracking-widest text-emerald-900 uppercase">
            DIGITAL PRODUCTS
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mt-2"
            style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
          >
            Software made for <span className="text-emerald-900">specific needs.</span>
          </h2>
        </div>

        {/* 4 Compact Product Cards in 1 Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="group bg-[#FFFDF9] rounded-3xl p-5 sm:p-6 border border-emerald-950/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Short Compact Image Preview */}
                <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden mb-5 bg-slate-100 border border-emerald-950/5">
                  <Image
                    src={product.image}
                    alt={`${product.name} software mockup`}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Product Name */}
                <h3
                  className="text-xl font-bold text-slate-900 mb-2 tracking-tight"
                  style={{ fontFamily: "var(--font-jarkanda), Playfair Display, Georgia, serif" }}
                >
                  {product.name}
                </h3>

                {/* Product Short Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 min-h-[42px]">
                  {product.description}
                </p>

                {/* Tags Pill Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-medium text-slate-600 bg-slate-100/80 rounded-full border border-slate-200/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Product CTA Button */}
              <div>
                <a
                  href={`#${product.id}`}
                  className={`w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium py-3 rounded-full transition-all duration-200 ${
                    product.isPrimaryButton
                      ? "bg-emerald-900 hover:bg-emerald-800 text-white shadow-sm hover:shadow-md"
                      : "bg-white hover:bg-emerald-50 text-emerald-950 border border-emerald-900/25 hover:border-emerald-900/50 shadow-xs"
                  }`}
                >
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
