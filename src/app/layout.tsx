import type { Metadata } from "next";
import "./globals.css";
import { Preloader } from "@/components/Preloader";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Fycon — Independent Software Brand",
  description: "Software built around the way you work. Crafting tailored web applications, business websites, and bespoke software solutions.",
  icons: {
    icon: [
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon_io/apple-touch-icon.png",
  },
  manifest: "/favicon_io/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-[#0F172A] antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <Preloader />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
