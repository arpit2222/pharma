"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";

export default function QrStandeePage() {
  const { profile, storeMode, lang } = usePharmacy();
  const [portalUrl, setPortalUrl] = useState("https://arogyacarepharmacy.in");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [posterSize, setPosterSize] = useState<"a4" | "a5">("a4");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPortalUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    if (!portalUrl) return;
    QRCode.toDataURL(portalUrl, {
      width: 480,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [portalUrl]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `${profile.slug}-fsda-qr.png`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Controls Header (Hidden on Print) */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 print:hidden">
        <div>
          <Badge className="bg-teal-100 text-teal-900 hover:bg-teal-100 mb-2">
            <QrCode className="h-3.5 w-3.5 mr-1" />
            Mandatory Billing Counter Display
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t(lang, "standeeTitle")}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t(lang, "standeeSubtitle")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleDownloadQr} disabled={!qrDataUrl}>
            <Download className="h-4 w-4 mr-1.5" />
            Download QR PNG
          </Button>
          <Button
            className="bg-teal-700 hover:bg-teal-800 text-white"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4 mr-1.5" />
            {t(lang, "printPoster")}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Settings Sidebar (Hidden on Print) */}
        <Card className="lg:col-span-4 print:hidden">
          <CardHeader>
            <CardTitle className="text-base">Standee Settings</CardTitle>
            <CardDescription>
              Customize the public URL encoded in the counter QR code before printing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="portal-url" className="text-xs font-semibold">
                Public Pharmacy Website URL
              </Label>
              <Input
                id="portal-url"
                value={portalUrl}
                onChange={(e) => setPortalUrl(e.target.value)}
                placeholder="https://yourpharmacy.in"
              />
              <p className="text-[11px] text-slate-500">
                Customers & Drug Inspectors scanning this QR code will open this URL directly without login.
              </p>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Print Layout Size</Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPosterSize("a4")}
                  className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                    posterSize === "a4"
                      ? "border-teal-600 bg-teal-50 text-teal-950 font-semibold"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  A4 Wall Poster
                  <span className="block text-[10px] font-normal text-slate-500">
                    Glass door / Wall
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPosterSize("a5")}
                  className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                    posterSize === "a5"
                      ? "border-teal-600 bg-teal-50 text-teal-950 font-semibold"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  A5 Counter Tent
                  <span className="block text-[10px] font-normal text-slate-500">
                    Billing desk standee
                  </span>
                </button>
              </div>
            </div>

            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 space-y-1.5 text-xs text-emerald-950">
              <p className="font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                UP FSDA Counter Checklist
              </p>
              <ul className="space-y-1 text-emerald-900/90 list-disc pl-4">
                <li>Place directly at the patient billing counter</li>
                <li>Keep QR clearly visible & laminated</li>
                <li>URL printed in readable text below QR</li>
                <li>Form 20/21 & UPPC Pharmacist No. shown</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Printable Standee Preview */}
        <div className="lg:col-span-8 flex justify-center">
          <div
            className={`w-full bg-white rounded-2xl border-2 border-teal-800 shadow-lg overflow-hidden print:shadow-none print:border-2 ${
              posterSize === "a5" ? "max-w-md" : "max-w-xl"
            }`}
          >
            {/* Top Government Mandate Header */}
            <div className="bg-teal-900 text-white px-6 py-4 text-center space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                UP FSDA COMPLIANCE • CIRCULAR FSDA/OC/2026-27/3208
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight pt-1">
                {profile.storeName}
              </h2>
              <p className="text-sm text-teal-100 font-medium">{profile.storeNameHi}</p>
            </div>

            {/* QR Focal Area */}
            <div className="p-6 sm:p-8 flex flex-col items-center text-center space-y-5">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-bold tracking-wide text-teal-900 uppercase">
                  {t(lang, "scanToVerify")}
                </p>
                <p className="text-xs text-slate-600">
                  लाइसेंस, पंजीकृत फार्मासिस्ट और साप्ताहिक दवा स्टॉक देखने के लिए स्कैन करें
                </p>
              </div>

              <div className="relative p-4 rounded-2xl border-4 border-teal-700 bg-white shadow-sm">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="UP FSDA Public Portal QR Code"
                    className={posterSize === "a5" ? "h-48 w-48" : "h-56 w-56"}
                  />
                ) : (
                  <div className="h-52 w-52 bg-slate-100 animate-pulse rounded-lg" />
                )}
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-4 py-1.5 text-xs font-mono font-semibold text-slate-800">
                <Smartphone className="h-3.5 w-3.5 text-teal-700" />
                <span>{portalUrl}</span>
                <ExternalLink className="h-3 w-3 text-slate-400 print:hidden" />
              </div>

              {/* Mandatory Credentials Strip */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 text-xs">
                  <p className="font-semibold text-slate-500 uppercase text-[10px]">
                    Drug Licence Numbers
                  </p>
                  <p className="font-mono font-bold text-slate-900">
                    Form 20: {profile.licenseForm20}
                  </p>
                  <p className="font-mono font-bold text-slate-900">
                    Form 21: {profile.licenseForm21}
                  </p>
                  <p className="text-slate-600 text-[11px]">
                    Holder: {profile.licenseHolderName}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center gap-3 text-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.pharmacistPhotoUrl}
                    alt={profile.pharmacistName}
                    className="h-14 w-14 rounded-lg border border-teal-200 object-cover shrink-0"
                  />
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-semibold text-slate-500 uppercase text-[10px]">
                      Registered Pharmacist
                    </p>
                    <p className="font-bold text-slate-900 truncate">{profile.pharmacistName}</p>
                    <p className="font-mono font-semibold text-teal-800">
                      {profile.pharmacistUppcReg}
                    </p>
                    <p className="text-[11px] text-slate-500">{profile.pharmacistQualification}</p>
                  </div>
                </div>
              </div>

              <div className="w-full rounded-lg bg-teal-50 border border-teal-200 px-4 py-2.5 text-[11px] text-teal-950 font-medium">
                {storeMode === "hospital"
                  ? "Hospital-Attached Pharmacy: Manufacturer, Brand/Generic, PTR (Procurement) & PTC (Consumer) prices published transparently."
                  : "Retail Pharmacy: Drug Licence, Pharmacist UPPC ID & Weekly Updated Medicine Stock published transparently."}
              </div>
            </div>

            <div className="bg-slate-900 text-slate-200 px-6 py-2.5 text-center text-[11px]">
              {profile.addressLine}, {profile.district}, {profile.state} – {profile.pincode} • Tel: {profile.phone}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
