import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PharmacyProvider } from "@/context/pharmacy-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arogya Care Pharmacy — UP FSDA Compliance & Transparency Portal",
  description:
    "UP FSDA Circular FSDA/OC/2026-27/3208 compliant public pharmacy website displaying Form 20/21 drug licence, registered UPPC pharmacist, weekly medicine stock, and hospital PTR/PTC transparency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50/70 text-slate-900">
        <PharmacyProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </PharmacyProvider>
      </body>
    </html>
  );
}
