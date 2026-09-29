import type { Metadata } from "next";
import "./globals.css";
import { ScrollToTop } from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Fycon — Independent Software Brand",
  description: "Software built around the way you work. From ready-to-use digital products to custom software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FAF9F5] text-[#0F172A] antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
