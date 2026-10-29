import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy — Fycon",
  description: "Learn how Fycon handles privacy, data, and technical information on our website.",
};

const sections = [
  { id: "information-we-collect", title: "1. Information We Collect" },
  { id: "information-you-provide", title: "2. Information You Provide Directly" },
  { id: "technical-information", title: "3. Website Technical Information" },
  { id: "cookies-and-analytics", title: "4. Cookies and Analytics" },
  { id: "third-party-services", title: "5. Third-Party Services" },
  { id: "data-security", title: "6. Data Security" },
  { id: "policy-changes", title: "7. Changes to This Policy" },
  { id: "contact", title: "8. Contact Information" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] selection:bg-emerald-100 selection:text-emerald-900 flex flex-col justify-between">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-950/10 py-4">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center group focus:outline-none">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-900 bg-emerald-950/5 hover:bg-emerald-950/10 px-4 py-2 rounded-full transition-all border border-emerald-950/10 hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 sm:px-8 py-12 lg:py-16">
        {/* Document Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-900 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-emerald-900/10">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Legal Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 font-mono mb-6">
            Last Updated: <span className="text-emerald-900 font-semibold">29 September 2026</span>
          </p>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-sans bg-white/70 border border-emerald-950/10 p-5 rounded-2xl shadow-sm">
            Fycon is an independent software brand operated by <strong className="text-slate-900 font-medium">Fathah KM</strong>. This Privacy Policy explains how information is handled when you visit the Fycon website.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Table of Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-white/80 border border-emerald-950/10 rounded-2xl p-6 shadow-sm backdrop-blur-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-4 pb-2 border-b border-emerald-950/10">
              Contents
            </h3>
            <nav className="space-y-2">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-xs font-medium text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 px-3 py-2 rounded-lg transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Detailed Content */}
          <div className="lg:col-span-8 space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
            {/* Section 1 */}
            <section id="information-we-collect" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                1. Information We Collect
              </h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  At present, Fycon does not intentionally collect or store personal information through this website.
                </p>
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 text-amber-950 text-xs sm:text-sm">
                  <strong className="font-semibold block mb-1 text-amber-900">Note regarding Email Subscription:</strong>
                  The email subscription field displayed on the website is currently a visual/demo feature only. It is not connected to a database, newsletter platform, or other data-collection service, and email addresses entered into it are not stored by Fycon.
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section id="information-you-provide" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                2. Information You Provide Directly
              </h2>
              <p className="mb-4">
                If you contact Fycon through external services such as:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 mb-4 text-slate-600">
                <li>Email</li>
                <li>WhatsApp</li>
                <li>Phone calls</li>
                <li>Other communication platforms</li>
              </ul>
              <p className="text-slate-600">
                the information you provide is handled through the respective service. Fycon may use that information to respond to your enquiry, discuss a project, provide a quotation, or provide services.
              </p>
            </section>

            {/* Section 3 */}
            <section id="technical-information" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                3. Website Technical Information
              </h2>
              <p className="mb-3 text-slate-600">
                The website may be hosted using third-party infrastructure. Such infrastructure may automatically process basic technical information such as IP addresses, browser information, device information, or server logs as part of operating and securing the website.
              </p>
              <p className="text-slate-600 font-medium">
                Fycon does not currently use this information to create personal profiles or sell personal information.
              </p>
            </section>

            {/* Section 4 */}
            <section id="cookies-and-analytics" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                4. Cookies and Analytics
              </h2>
              <p className="text-slate-600">
                Fycon does not currently intentionally use cookies or analytics tools to track visitors for advertising or profiling purposes.
              </p>
              <p className="mt-3 text-slate-500 text-xs sm:text-sm">
                If this changes in the future, this Privacy Policy will be updated accordingly.
              </p>
            </section>

            {/* Section 5 */}
            <section id="third-party-services" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                5. Third-Party Services
              </h2>
              <p className="text-slate-600">
                The website may contain links to third-party services such as WhatsApp, email providers, or other external platforms. Once you leave the Fycon website and use those services, their respective privacy policies and terms apply.
              </p>
            </section>

            {/* Section 6 */}
            <section id="data-security" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                6. Data Security
              </h2>
              <p className="text-slate-600">
                Fycon takes reasonable steps to protect information received through direct communications. However, no method of electronic transmission or storage can be guaranteed to be completely secure.
              </p>
            </section>

            {/* Section 7 */}
            <section id="policy-changes" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                7. Changes to This Policy
              </h2>
              <p className="text-slate-600">
                This Privacy Policy may be updated when the website, services, or data practices change. The latest version will always be published on this page.
              </p>
            </section>

            {/* Section 8 Contact */}
            <section id="contact" className="scroll-mt-28 bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
              <h2 className="text-xl font-serif font-bold mb-4 flex items-center gap-2 text-white">
                <Mail className="w-5 h-5 text-emerald-400" />
                8. Contact Information
              </h2>
              <p className="text-emerald-100/90 text-sm mb-6">
                For questions regarding this Privacy Policy, please contact us directly:
              </p>

              <div className="bg-emerald-950/70 border border-emerald-700/50 rounded-xl p-5 space-y-2">
                <div className="font-bold text-base text-white">Fycon</div>
                <div className="text-xs text-emerald-300">Independent Software Brand</div>
                <div className="pt-2">
                  <a
                    href="mailto:hellofycon@gmail.com"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>hellofycon@gmail.com</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
