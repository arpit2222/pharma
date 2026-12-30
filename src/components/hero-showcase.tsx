"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  MapPin,
  MessageCircle,
  Palette,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Upload,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";

export type HeroThemeMode = "clinical" | "wellness" | "bento";

const HERO_THEME_STORAGE_KEY = "pharma_hero_theme_mode_v1";

interface HeroShowcaseProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onOpenInspector: () => void;
  lastUpdatedFormatted: string;
  stats: { total: number; inStock: number; lowStock: number; outOfStock: number };
}

export function HeroShowcase({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  onOpenInspector,
  lastUpdatedFormatted,
  stats,
}: HeroShowcaseProps) {
  const { profile, storeMode, lang, compliance } = usePharmacy();
  const [heroMode, setHeroMode] = useState<HeroThemeMode>("clinical");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(HERO_THEME_STORAGE_KEY) as HeroThemeMode | null;
      if (saved === "clinical" || saved === "wellness" || saved === "bento") {
        setHeroMode(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSelectMode = (mode: HeroThemeMode) => {
    setHeroMode(mode);
    try {
      window.localStorage.setItem(HERO_THEME_STORAGE_KEY, mode);
    } catch {
      // ignore
    }
  };

  const whatsappHref = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${profile.storeName}, I would like to share a prescription or verify medicine availability for counter pickup.`
  )}`;

  const themeOptions: { id: HeroThemeMode; label: string; hint: string }[] = [
    { id: "clinical", label: "1. Clinical Care", hint: "Mint & Emerald" },
    { id: "wellness", label: "2. Modern Wellness", hint: "Aqua Glass & Studio" },
    { id: "bento", label: "3. Bold Bento", hint: "Forest & Gold" },
  ];

  return (
    <section className="relative border-b border-slate-200/80 bg-white">
      {/* Live Hero Theme Switcher Bar (Great for Client Demos) */}
      <div className="bg-slate-50/90 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <Palette className="h-3.5 w-3.5 text-teal-700" />
            <span>Hero Style Sample:</span>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1 border border-slate-200 shadow-2xs">
            {themeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectMode(opt.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  heroMode === opt.id
                    ? opt.id === "bento"
                      ? "bg-[#0e3a2d] text-[#fde047] shadow-xs"
                      : opt.id === "wellness"
                      ? "bg-teal-600 text-white shadow-xs"
                      : "bg-emerald-700 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===================================================================
          MODE 1: CLINICAL CARE (Inspired by HealixPharma — Pastel Mint & Forest Green)
      ==================================================================== */}
      {heroMode === "clinical" && (
        <div className="relative overflow-hidden bg-gradient-to-br from-[#eef9f3] via-[#f6fcf9] to-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-emerald-800 shadow-2xs">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    {t(lang, "heroEyebrow")}
                  </span>
                  <Badge
                    variant="outline"
                    className="bg-emerald-50 border-emerald-200 text-emerald-900 text-xs"
                  >
                    {storeMode === "hospital" ? (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5" />
                        {t(lang, "hospitalMode")} (PTR/PTC)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Store className="h-3.5 w-3.5" />
                        {t(lang, "retailMode")}
                      </span>
                    )}
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                  {lang === "hi" ? (
                    t(lang, "heroHeadline")
                  ) : (
                    <>
                      Healthcare &amp; Medicines,{" "}
                      <span className="text-emerald-700">Verified at Your Counter</span>
                    </>
                  )}
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t(lang, "heroSubheadline")}
                </p>

                {/* Inline Trust Micro-Badges (HealixPharma signature) */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {t(lang, "trustGenuine")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="h-4 w-4 text-emerald-600" />
                    {t(lang, "trustPharmacist")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    {t(lang, "trustPricing")}
                  </span>
                </div>

                {/* Integrated Pill Search + Dark Forest Green CTA */}
                <form
                  onSubmit={onSearchSubmit}
                  className="flex flex-col sm:flex-row gap-2 p-2 rounded-full bg-white border border-emerald-200/90 shadow-lg shadow-emerald-950/5 max-w-2xl"
                >
                  <div className="relative flex-1">
                    <Search className="h-4 w-4 text-emerald-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t(lang, "heroSearchPlaceholder")}
                      className="pl-11 h-11 border-0 shadow-none focus-visible:ring-0 text-sm bg-transparent rounded-full"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="h-11 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-semibold px-6 shrink-0"
                  >
                    {t(lang, "heroCtaStock")}
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </form>
              </div>

              {/* Right: Soft Circular Botanical Visual + Floating "Upload Prescription" Card */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-md">
                  {/* Soft Sage Botanical Circle Backdrop */}
                  <div className="relative rounded-[2.25rem] bg-gradient-to-b from-[#d8f3e5] to-[#e9f8f0] p-6 pb-8 border border-emerald-200/80 shadow-xl shadow-emerald-950/5">
                    {/* Top Verified Pill */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <Badge className="bg-emerald-800 text-white hover:bg-emerald-800 text-[11px] rounded-full px-3">
                        <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-300" />
                        {t(lang, "verifiedActive")}
                      </Badge>
                      <span className="text-[11px] font-mono font-semibold text-emerald-900 bg-white/80 px-2.5 py-0.5 rounded-full">
                        {stats.inStock}/{stats.total} {t(lang, "inStock")}
                      </span>
                    </div>

                    {/* Center Pharmacist Visual inside Soft Circle */}
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="relative">
                        <div className="h-36 w-36 rounded-full border-4 border-white shadow-lg overflow-hidden bg-teal-50">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={profile.pharmacistPhotoUrl}
                            alt={profile.pharmacistName}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="absolute -bottom-1 right-1 h-8 w-8 rounded-full bg-emerald-600 text-white border-2 border-white flex items-center justify-center shadow-sm">
                          <ShieldCheck className="h-4 w-4" />
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-lg leading-tight">
                          {profile.pharmacistName}
                        </p>
                        <p className="text-xs text-emerald-900 font-medium">
                          {profile.pharmacistQualification} •{" "}
                          <span className="font-mono font-bold">{profile.pharmacistUppcReg}</span>
                        </p>
                        <p className="text-[11px] text-slate-600 mt-1">
                          Form 20: <span className="font-mono font-semibold">{profile.licenseForm20}</span>
                        </p>
                      </div>
                    </div>

                    {/* Floating "WhatsApp / Upload Prescription" Action Card (HealixPharma signature) */}
                    <div className="mt-6 rounded-2xl bg-white p-4 shadow-lg border border-emerald-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                          <Upload className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                            Send Prescription on WhatsApp
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            Pharmacist review • Zero-wait pickup
                          </p>
                        </div>
                      </div>
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        <Button
                          size="sm"
                          className="rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-4 shrink-0"
                        >
                          Send
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          MODE 2: MODERN WELLNESS (Inspired by Biotales & BetterVits — Aqua Glow + Frosted Pills + Navy Ticker)
      ==================================================================== */}
      {heroMode === "wellness" && (
        <div className="bg-gradient-to-b from-[#e8faf8] via-[#f4fdfc] to-white pt-6 sm:pt-10 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-white via-[#f3fcfb] to-[#dff7f4] shadow-[0_24px_60px_-20px_rgba(13,148,136,0.22)] overflow-hidden">
              <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Editorial BetterVits/Biotales Typography */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-teal-700">
                    <Sparkles className="h-4 w-4 text-teal-500" />
                    <span>{profile.district}, {profile.state} • {t(lang, "verifiedActive")}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-[#0b2938] leading-[1.12]">
                    {lang === "hi" ? (
                      <span className="font-bold">{t(lang, "heroHeadline")}</span>
                    ) : (
                      <>
                        Choose{" "}
                        <span className="font-bold relative inline-block">
                          Transparent
                          <span className="absolute left-0 -bottom-1 w-full h-1 rounded-full bg-teal-400" />
                        </span>{" "}
                        Pharmacy Care
                      </>
                    )}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {t(lang, "heroSubheadline")}
                  </p>

                  {/* Sleek Minimal Search & Vivid Teal/Navy CTA */}
                  <form
                    onSubmit={onSearchSubmit}
                    className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-1"
                  >
                    <div className="relative flex-1">
                      <Search className="h-4 w-4 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t(lang, "heroSearchPlaceholder")}
                        className="pl-10 h-11 rounded-full bg-white/90 border-teal-200 text-sm"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="h-11 rounded-full bg-[#0b2938] hover:bg-[#103c52] text-white font-semibold px-6 shrink-0"
                    >
                      {t(lang, "heroCtaStock")}
                      <ArrowRight className="h-4 w-4 ml-1.5" />
                    </Button>
                  </form>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full border-teal-300 bg-white/80 text-teal-900 hover:bg-teal-50"
                      >
                        <MessageCircle className="h-4 w-4 mr-1.5 text-teal-600" />
                        {t(lang, "heroCtaWhatsapp")}
                      </Button>
                    </a>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onOpenInspector}
                      className="rounded-full text-[#0b2938] hover:bg-teal-100/60"
                    >
                      <ShieldCheck className="h-4 w-4 mr-1.5 text-teal-700" />
                      {t(lang, "inspectorVerify")}
                    </Button>
                  </div>
                </div>

                {/* Right: Studio 3D Pharmacy Bottle Composition + Frosted Glass Callout Pills */}
                <div className="lg:col-span-5 relative flex items-center justify-center py-4">
                  <div className="relative w-full max-w-sm">
                    {/* Crisp Studio Vector Render of Medicine Bottles on Mint Plinths */}
                    <div className="rounded-3xl bg-gradient-to-b from-[#d8f6f2] to-[#ecfaf8] border border-white/90 p-6 shadow-inner flex items-center justify-center">
                      <svg
                        viewBox="0 0 320 240"
                        className="w-full h-52 sm:h-60 drop-shadow-md"
                        aria-label="Modern pharmacy medicine studio visual"
                      >
                        <defs>
                          <linearGradient id="bottleWhite" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor="#e2f3f0" />
                          </linearGradient>
                          <linearGradient id="bottleTeal" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#14b8a6" />
                            <stop offset="100%" stopColor="#0f766e" />
                          </linearGradient>
                          <linearGradient id="plinth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#c2ece5" />
                            <stop offset="100%" stopColor="#99dfd4" />
                          </linearGradient>
                        </defs>
                        {/* Plinths */}
                        <rect x="35" y="178" width="250" height="36" rx="14" fill="url(#plinth)" />
                        <rect x="130" y="152" width="125" height="28" rx="10" fill="#b4e8df" />
                        {/* Left Bottle (Tall White) */}
                        <g transform="rotate(-6 115 110)">
                          <rect x="78" y="42" width="44" height="16" rx="5" fill="#0b2938" />
                          <rect x="64" y="58" width="72" height="122" rx="16" fill="url(#bottleWhite)" stroke="#cbd5e1" strokeWidth="1.5" />
                          <rect x="68" y="84" width="64" height="62" rx="6" fill="#f0fdfa" />
                          <rect x="78" y="96" width="44" height="7" rx="3.5" fill="#0f766e" />
                          <rect x="78" y="110" width="32" height="5" rx="2.5" fill="#94a3b8" />
                          <circle cx="100" cy="130" r="9" fill="#14b8a6" opacity="0.2" />
                          <path d="M100 126v8M96 130h8" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
                        </g>
                        {/* Right Bottle (Teal Accent) */}
                        <g transform="rotate(7 205 110)">
                          <rect x="176" y="56" width="40" height="14" rx="5" fill="#ffffff" stroke="#99f6e4" />
                          <rect x="164" y="70" width="64" height="94" rx="14" fill="url(#bottleTeal)" />
                          <rect x="168" y="90" width="56" height="48" rx="6" fill="#ffffff" opacity="0.95" />
                          <rect x="176" y="102" width="40" height="6" rx="3" fill="#0b2938" />
                          <rect x="176" y="114" width="28" height="4.5" rx="2" fill="#14b8a6" />
                          <rect x="176" y="123" width="34" height="4.5" rx="2" fill="#cbd5e1" />
                        </g>
                        {/* Capsules */}
                        <rect x="52" y="170" width="24" height="11" rx="5.5" fill="#0f766e" transform="rotate(-18 64 175)" />
                        <rect x="242" y="172" width="24" height="11" rx="5.5" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" transform="rotate(20 254 177)" />
                      </svg>
                    </div>

                    {/* Frosted-White Floating Callout Pills (Biotales signature) */}
                    <div className="absolute -top-3 -left-2 sm:-left-4 rounded-full bg-white/90 backdrop-blur border border-teal-200 px-3 py-1.5 shadow-md flex items-center gap-1.5 text-[11px] font-semibold text-[#0b2938]">
                      <FileCheck2 className="h-3.5 w-3.5 text-teal-600" />
                      <span>Form 20/21 Verified</span>
                    </div>

                    <div className="absolute top-1/2 -right-2 sm:-right-4 -translate-y-1/2 rounded-full bg-white/90 backdrop-blur border border-teal-200 px-3 py-1.5 shadow-md flex items-center gap-1.5 text-[11px] font-semibold text-[#0b2938]">
                      <CalendarClock className="h-3.5 w-3.5 text-emerald-600" />
                      <span>≤ 7-Day Live Stock</span>
                    </div>

                    <div className="absolute -bottom-3 left-4 rounded-full bg-[#0b2938] text-white px-3.5 py-1.5 shadow-md flex items-center gap-1.5 text-[11px] font-semibold">
                      <UserCheck className="h-3.5 w-3.5 text-teal-300" />
                      <span>{profile.pharmacistName} ({profile.pharmacistUppcReg})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Full-Width Dark Navy Impact & Transparency Ticker (BetterVits signature) */}
              <div className="bg-[#0b2938] text-teal-50 px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <span className="font-semibold text-teal-300">
                    ✓ {stats.total} Verified SKUs ({stats.inStock} In Stock)
                  </span>
                  <span>
                    {t(lang, "lastUpdated")}: <strong>{lastUpdatedFormatted}</strong>
                  </span>
                  <span className="hidden md:inline text-teal-200">
                    DL: {profile.licenseForm20}
                  </span>
                </div>
                <Link
                  href="/qr-standee"
                  className="inline-flex items-center gap-1 text-teal-300 hover:text-white font-semibold"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  {t(lang, "counterQrShort")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          MODE 3: BOLD BENTO (Inspired by MEDSY — Deep Forest Emerald + Butter Yellow + Bento Cards)
      ==================================================================== */}
      {heroMode === "bento" && (
        <div className="bg-slate-50 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_top_right,#1f664f_0%,#0d382b_55%,#072018_100%)] text-white p-6 sm:p-10 lg:p-12 shadow-2xl">
              {/* Oversized Background Watermark Typography (MEDSY signature) */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-6 left-1/2 -translate-x-1/2 text-[4.5rem] sm:text-[7.5rem] lg:text-[9.5rem] font-black tracking-tighter text-white/[0.05] whitespace-nowrap leading-none"
              >
                VERIFIED PHARMA
              </div>

              <div className="relative space-y-8">
                {/* Upper Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-[#fde047] text-[#072018] hover:bg-[#fde047] font-bold text-xs rounded-full px-3">
                        <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                        {t(lang, "verifiedActive")}
                      </Badge>
                      <span className="text-xs text-emerald-200 font-mono">
                        DL: {profile.licenseForm20}
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] uppercase">
                      {lang === "hi" ? t(lang, "heroHeadline") : "Supervised & Transparent Medications"}
                    </h1>

                    <p className="text-sm sm:text-base text-emerald-100/90 max-w-xl leading-relaxed">
                      {t(lang, "heroSubheadline")}
                    </p>

                    {/* Social Proof Avatars + Butter-Yellow CTA (MEDSY signature) */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <form
                        onSubmit={onSearchSubmit}
                        className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full p-1.5 w-full sm:w-auto sm:min-w-[340px]"
                      >
                        <Search className="h-4 w-4 text-emerald-200 ml-2.5 shrink-0" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={t(lang, "heroSearchPlaceholder")}
                          className="h-9 border-0 bg-transparent text-white placeholder:text-emerald-200/70 focus-visible:ring-0 text-xs sm:text-sm"
                        />
                        <button
                          type="submit"
                          className="h-9 px-4 rounded-full bg-[#fde047] hover:bg-[#facc15] text-[#072018] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition-colors"
                        >
                          Search
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </form>

                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        <button
                          type="button"
                          className="h-11 px-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                        >
                          <MessageCircle className="h-4 w-4 text-[#fde047]" />
                          {t(lang, "heroCtaWhatsapp")}
                        </button>
                      </a>
                    </div>
                  </div>

                  {/* Right: High-Contrast Pharmacist Spotlight + Patient Counter */}
                  <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                    <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4 w-full max-w-sm flex items-center gap-3.5">
                      <div className="h-16 w-16 rounded-2xl border-2 border-[#fde047] overflow-hidden bg-teal-50 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={profile.pharmacistPhotoUrl}
                          alt={profile.pharmacistName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#fde047]">
                          {t(lang, "onDutyVerified")}
                        </span>
                        <p className="font-bold text-white text-base truncate">
                          {profile.pharmacistName}
                        </p>
                        <p className="text-xs text-emerald-200 font-mono">
                          {profile.pharmacistQualification} • {profile.pharmacistUppcReg}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-emerald-100">
                      <div className="flex -space-x-2">
                        {["RK", "SM", "AP", "VN"].map((init, i) => (
                          <span
                            key={init}
                            className={`h-8 w-8 rounded-full border-2 border-[#0d382b] flex items-center justify-center text-[10px] font-bold ${
                              i % 2 === 0
                                ? "bg-[#fde047] text-[#072018]"
                                : "bg-emerald-400 text-[#072018]"
                            }`}
                          >
                            {init}
                          </span>
                        ))}
                      </div>
                      <span>
                        <strong className="text-white">10,000+</strong> Verified Patients Served in{" "}
                        {profile.district}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bento Grid (MEDSY signature: Left pill tags + Right Yellow & Dark Stat Cards) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end pt-2 border-t border-white/10">
                  {/* Bottom-Left Category Pills */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Form 20 & 21",
                        storeMode === "hospital" ? "Hospital PTR/PTC" : "Retail Store",
                        "Weekly Stock",
                        "UPPC Pharmacist",
                        "Cold-Chain",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/25 bg-white/5 px-3 py-1 text-[11px] font-medium text-emerald-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-emerald-200/80 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#fde047] shrink-0" />
                      <span>
                        Ensuring Accuracy &amp; Pricing Transparency • {profile.operatingHours}
                      </span>
                    </p>
                  </div>

                  {/* Bottom-Right Bento Card 1: Warm Butter-Yellow Savings Card */}
                  <div className="lg:col-span-3 rounded-2xl bg-[#fde047] text-[#072018] p-4 shadow-lg space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                      Hospital / Fair Pricing
                    </span>
                    <p className="text-3xl font-black tracking-tight">Up to 24%</p>
                    <p className="text-xs font-semibold leading-snug">
                      Average Patient Savings (PTC vs. MRP) disclosed live
                    </p>
                  </div>

                  {/* Bottom-Right Bento Card 2: Dark Charcoal Compliance Analytics Card */}
                  <div className="lg:col-span-4 rounded-2xl bg-[#091c15] border border-white/15 p-4 shadow-lg space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">7-Day FSDA Freshness</span>
                      <span className="font-mono text-[#fde047] font-bold">
                        {compliance.daysRemaining}d {compliance.hoursRemaining}h {t(lang, "leftCycle")}
                      </span>
                    </div>
                    {/* Hatched Mini Bar Chart Visual */}
                    <div className="grid grid-cols-7 gap-1.5 items-end h-10 pt-1">
                      {[70, 85, 65, 90, 80, 95, 100].map((h, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${h}%` }}
                          className={`rounded-t-md ${
                            idx === 6
                              ? "bg-[#fde047]"
                              : idx >= 4
                              ? "bg-emerald-400"
                              : "bg-emerald-700/80"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-emerald-200/80">
                      <span>{stats.inStock} of {stats.total} SKUs In Stock</span>
                      <button
                        type="button"
                        onClick={onOpenInspector}
                        className="text-[#fde047] font-semibold hover:underline"
                      >
                        {t(lang, "inspectorVerify")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
