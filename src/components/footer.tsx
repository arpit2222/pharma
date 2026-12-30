"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, Phone, MapPin, Sparkles } from "lucide-react";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";

export function Footer() {
  const { profile, lang, isSupabaseConnected } = usePharmacy();

  return (
    <footer className="border-t border-slate-200 bg-white mt-12 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Mandatory Non-E-Commerce Regulatory Notice */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">
              Regulatory Transparency Notice (UP FSDA Circular No. FSDA/OC/2026-27/3208)
            </p>
            <p className="text-amber-900/90 leading-relaxed">
              {t(lang, "nonEcommerceNotice")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="space-y-2">
            <p className="font-bold text-slate-900">{profile.storeName}</p>
            <p className="text-slate-600 text-xs flex items-start gap-1.5">
              <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <span>
                {profile.addressLine}, {profile.district}, {profile.state} – {profile.pincode}
              </span>
            </p>
            <p className="text-slate-600 text-xs flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-teal-700" />
              <span>{profile.phone} • {profile.operatingHours}</span>
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-slate-600">
            <p className="font-semibold text-slate-900 text-sm">Compliance Links</p>
            <div className="flex flex-col gap-1">
              <Link href="/" className="hover:text-teal-700">
                Public Licence & Weekly Medicine Stock
              </Link>
              <Link href="/qr-standee" className="hover:text-teal-700">
                Printable Counter QR Standee (A4/A5)
              </Link>
              <Link href="/admin" className="hover:text-teal-700">
                Pharmacy Admin & CSV Stock Upload
              </Link>
              <Link href="/more-features" className="text-teal-700 font-medium inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Explore Full Pharmacy Growth Suite (Billing + WhatsApp + Loyalty)
              </Link>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-600">
            <p className="font-semibold text-slate-900 text-sm">System & Database Status</p>
            <p>
              Backend Mode:{" "}
              <span className="font-mono font-semibold text-teal-800">
                {isSupabaseConnected ? "Supabase Live Connected" : "Interactive Demo Mode (Local Sync)"}
              </span>
            </p>
            <p className="text-slate-500">
              Form 20: <span className="font-mono">{profile.licenseForm20}</span> • Form 21:{" "}
              <span className="font-mono">{profile.licenseForm21}</span>
            </p>
            <p className="text-slate-500">
              Registered Pharmacist: {profile.pharmacistName} ({profile.pharmacistUppcReg})
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
