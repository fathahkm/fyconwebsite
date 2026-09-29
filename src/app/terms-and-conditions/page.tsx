import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Terms & Conditions — Fycon",
  description: "Terms & Conditions for using Fycon website, digital products, and custom software services.",
};

const sections = [
  { id: "website", title: "1. Website" },
  { id: "digital-products", title: "2. Digital Products" },
  { id: "free-trials", title: "3. Free Trials" },
  { id: "custom-software", title: "4. Custom Software" },
  { id: "project-scope", title: "5. Changes to Project Scope" },
  { id: "payments", title: "6. Payments" },
  { id: "intellectual-property", title: "7. Intellectual Property" },
  { id: "client-materials", title: "8. Client Materials" },
  { id: "third-party-services", title: "9. Third-Party Services" },
  { id: "support-maintenance", title: "10. Support and Maintenance" },
  { id: "refunds-cancellations", title: "11. Refunds and Cancellations" },
  { id: "availability", title: "12. Availability" },
  { id: "limitation-liability", title: "13. Limitation of Liability" },
  { id: "changes-products", title: "14. Changes to Products & Services" },
  { id: "changes-terms", title: "15. Changes to These Terms" },
  { id: "governing-law", title: "16. Governing Law" },
  { id: "contact", title: "17. Contact Information" },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0F172A] selection:bg-emerald-100 selection:text-emerald-900 flex flex-col justify-between">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-emerald-950/10 py-4">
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

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 sm:px-8 py-12 lg:py-16">
        {/* Document Title Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-900 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-emerald-900/10">
            <FileText className="w-3.5 h-3.5 text-emerald-700" />
            <span>Legal Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-sm text-slate-500 font-mono mb-6">
            Last Updated: <span className="text-emerald-900 font-semibold">29 September 2026</span>
          </p>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-sans bg-white/70 border border-emerald-950/10 p-5 rounded-2xl shadow-sm">
            Welcome to Fycon. Fycon is an independent software brand operated by <strong className="text-slate-900 font-medium">Fathah KM</strong>. By using this website or purchasing a Fycon product or custom software service, you agree to these Terms & Conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Table of Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-white/80 border border-emerald-950/10 rounded-2xl p-6 shadow-sm backdrop-blur-sm max-h-[calc(100vh-8rem)] overflow-y-auto">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-4 pb-2 border-b border-emerald-950/10">
              Navigation
            </h3>
            <nav className="space-y-1">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-xs font-medium text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 px-3 py-1.5 rounded-lg transition-colors truncate"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Detailed Content */}
          <div className="lg:col-span-8 space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
            {/* Section 1 */}
            <section id="website" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                1. Website
              </h2>
              <p className="mb-3 text-slate-600">
                The Fycon website provides information about software products and custom software development services.
              </p>
              <p className="text-slate-600">
                You agree to use the website only for lawful purposes and not to misuse, damage, interfere with, or attempt to gain unauthorized access to the website or its systems.
              </p>
            </section>

            {/* Section 2 */}
            <section id="digital-products" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                2. Digital Products
              </h2>
              <p className="mb-3 text-slate-600">
                Fycon may offer ready-to-use software products under different licensing or subscription plans. Product availability, features, pricing, licensing period, and included services will be specified for each product.
              </p>
              <p className="font-semibold text-slate-800 text-xs sm:text-sm uppercase tracking-wider mb-2">
                Unless specifically stated otherwise:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 pl-2">
                <li>Product subscriptions provide access for the purchased subscription period.</li>
                <li>Access may be suspended when a subscription expires or payment is not renewed.</li>
                <li>Bug fixes and normal updates may be included during an active subscription.</li>
                <li>Lifetime licenses provide continued use of the purchased version, subject to the applicable product terms.</li>
                <li>Major future versions or significant new features may be offered separately.</li>
                <li>Source code is not included with ready-to-use products unless explicitly agreed.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="free-trials" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                3. Free Trials
              </h2>
              <p className="text-slate-600">
                Some Fycon products may offer a free trial. Trial availability, features, and conditions may vary by product. Fycon may change or discontinue a trial offer at any time.
              </p>
            </section>

            {/* Section 4 */}
            <section id="custom-software" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                4. Custom Software
              </h2>
              <p className="mb-4 text-slate-600">
                Fycon also provides custom software development based on individual client requirements. A custom project may include:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-xs font-medium text-emerald-950 text-center">
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Requirement Discussion</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Proposal & Quotation</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">UI/UX Design</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Client Approval</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Development</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Testing</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Deployment & Handover</div>
                <div className="bg-emerald-50 border border-emerald-900/10 p-2.5 rounded-lg">Support</div>
              </div>
              <p className="text-slate-600">
                The exact scope, price, timeline, payment schedule, and deliverables will be agreed upon before development begins.
              </p>
            </section>

            {/* Section 5 */}
            <section id="project-scope" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                5. Changes to Project Scope
              </h2>
              <p className="mb-3 text-slate-600">
                Requests that fall outside the agreed project scope may require additional charges and may affect the project timeline.
              </p>
              <p className="mb-3 text-slate-600">
                Minor reasonable changes may be accommodated where practical.
              </p>
              <p className="text-slate-600">
                New features, modules, major design changes, or substantial changes to requirements may be quoted separately.
              </p>
            </section>

            {/* Section 6 */}
            <section id="payments" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                6. Payments
              </h2>
              <p className="mb-3 text-slate-600">
                Payment terms for custom projects will be agreed upon in the project proposal or agreement.
              </p>
              <p className="text-slate-600">
                For digital products, the applicable price and payment terms will be displayed when the product is purchased or subscribed to.
              </p>
            </section>

            {/* Section 7 */}
            <section id="intellectual-property" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                7. Intellectual Property
              </h2>
              <p className="mb-3 text-slate-600">
                For ready-to-use Fycon products, all software, source code, designs, and related intellectual property remain with Fycon unless otherwise stated.
              </p>
              <p className="mb-3 text-slate-600">
                For custom software projects, ownership and licensing of the final work will be determined by the specific agreement with the client.
              </p>
              <p className="mb-3 text-slate-600">
                Any pre-existing Fycon code, libraries, frameworks, tools, or components remain the property of Fycon unless expressly transferred.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm text-slate-500">
                Third-party software and services remain subject to their respective licenses and terms.
              </p>
            </section>

            {/* Section 8 */}
            <section id="client-materials" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                8. Client Materials
              </h2>
              <p className="text-slate-600">
                Clients are responsible for ensuring that any content, images, data, documents, trademarks, or other materials they provide to Fycon can legally be used for the project.
              </p>
            </section>

            {/* Section 9 */}
            <section id="third-party-services" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                9. Third-Party Services
              </h2>
              <p className="mb-3 text-slate-600">
                Some software projects may depend on third-party services such as hosting providers, payment gateways, APIs, cloud services, domain providers, or other platforms.
              </p>
              <p className="text-slate-600">
                Their availability, pricing, policies, and terms are controlled by those providers.
              </p>
            </section>

            {/* Section 10 */}
            <section id="support-maintenance" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                10. Support and Maintenance
              </h2>
              <p className="mb-3 text-slate-600">
                Support may be provided after delivery depending on the project or product plan.
              </p>
              <p className="mb-3 text-slate-600">
                Bug fixes relating to agreed and delivered functionality may be handled without additional development charges.
              </p>
              <p className="text-slate-600">
                New features, major modifications, or additional development may be charged separately.
              </p>
            </section>

            {/* Section 11 */}
            <section id="refunds-cancellations" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                11. Refunds and Cancellations
              </h2>
              <p className="mb-3 text-slate-600">
                Refund and cancellation terms may vary depending on the product, subscription, or custom project.
              </p>
              <p className="text-slate-600">
                Any applicable refund conditions will be communicated before purchase or agreed upon as part of the project terms.
              </p>
            </section>

            {/* Section 12 */}
            <section id="availability" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                12. Availability
              </h2>
              <p className="mb-3 text-slate-600">
                Fycon aims to keep its website and software services available and functional, but continuous or uninterrupted availability cannot be guaranteed.
              </p>
              <p className="text-slate-600">
                Temporary interruptions may occur because of maintenance, technical issues, hosting problems, third-party services, or circumstances beyond reasonable control.
              </p>
            </section>

            {/* Section 13 */}
            <section id="limitation-liability" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                13. Limitation of Liability
              </h2>
              <p className="mb-3 text-slate-600">
                Fycon will make reasonable efforts to provide reliable software and services.
              </p>
              <p className="text-slate-600">
                However, to the extent permitted by applicable law, Fycon will not be responsible for indirect or consequential losses arising from the use or inability to use the website, software, or third-party services.
              </p>
            </section>

            {/* Section 14 */}
            <section id="changes-products" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                14. Changes to Products and Services
              </h2>
              <p className="mb-3 text-slate-600">
                Fycon may modify, improve, replace, or discontinue products, features, or services when necessary.
              </p>
              <p className="text-slate-600">
                Existing customers will be subject to the terms applicable to their particular purchase, subscription, or project agreement.
              </p>
            </section>

            {/* Section 15 */}
            <section id="changes-terms" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                15. Changes to These Terms
              </h2>
              <p className="mb-3 text-slate-600">
                These Terms & Conditions may be updated from time to time.
              </p>
              <p className="text-slate-600">
                The updated version will be published on this page with a revised "Last Updated" date.
              </p>
            </section>

            {/* Section 16 */}
            <section id="governing-law" className="scroll-mt-28 bg-white/60 border border-emerald-950/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-serif font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                16. Governing Law
              </h2>
              <p className="mb-3 text-slate-600">
                These Terms & Conditions are governed by the applicable laws of India.
              </p>
              <p className="text-slate-600">
                Any disputes will be subject to the applicable courts and legal jurisdiction in Kerala, India, unless otherwise agreed in writing.
              </p>
            </section>

            {/* Section 17 Contact */}
            <section id="contact" className="scroll-mt-28 bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
              <h2 className="text-xl font-serif font-bold mb-4 flex items-center gap-2 text-white">
                <Mail className="w-5 h-5 text-emerald-400" />
                17. Contact Information
              </h2>
              <p className="text-emerald-100/90 text-sm mb-6">
                For questions regarding these Terms & Conditions:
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
