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
  title: "Arogya Care Pharmacy — Licensed Pharmacy & Live Stock Transparency",
  description:
    "UP FSDA Circular FSDA/OC/2026-27/3208 compliant pharmacy website featuring live weekly medicine availability, Form 20/21 drug licences, registered UPPC pharmacist verification, and transparent PTR/PTC pricing.",
  openGraph: {
    title: "Arogya Care Pharmacy — Live Medicine Stock & Compliance Portal",
    description:
      "Check live weekly medicine stock, verify Form 20/21 drug licences & UPPC pharmacist credentials, or reserve prescriptions via WhatsApp.",
    type: "website",
  },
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
