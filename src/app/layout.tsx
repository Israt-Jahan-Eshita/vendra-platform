import type { Metadata } from "next";
import "./globals.css";
import { VendraProvider } from "@/context/VendraContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Vendra — AI Vendor Risk & Procurement Intelligence Platform",
  description:
    "Assess, score, and govern every vendor in 3 days instead of 22. Deterministic TPRM scoring, Banglish evidence parsing, contract clause intelligence, and renewal trap protection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <VendraProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </VendraProvider>
      </body>
    </html>
  );
}

