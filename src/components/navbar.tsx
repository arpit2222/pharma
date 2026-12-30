"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Languages,
  LayoutDashboard,
  Menu,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";
import { InspectorVerifyDialog } from "./inspector-verify-dialog";

export function Navbar() {
  const pathname = usePathname();
  const { profile, storeMode, setStoreMode, lang, setLang } = usePharmacy();
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t(lang, "navPublicPortal"), icon: Store },
    { href: "/qr-standee", label: t(lang, "navQrStandee"), icon: QrCode },
    { href: "/admin", label: t(lang, "navAdmin"), icon: LayoutDashboard },
    {
      href: "/more-features",
      label: t(lang, "navMoreFeatures"),
      icon: Sparkles,
      highlight: true,
    },
  ];

  return (
    <>
      {/* Top Official UP FSDA Compliance Ribbon */}
      <div className="bg-teal-900 text-teal-50 text-xs print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-300 shrink-0" />
            <span className="font-medium">{t(lang, "govtNoticeBadge")}</span>
            <span className="hidden md:inline text-teal-300">•</span>
            <span className="hidden md:inline text-teal-200">
              {profile.district}, {profile.state}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Demo Mode Switcher: Retail vs Hospital */}
            <div className="inline-flex items-center rounded-full bg-teal-950/70 p-0.5 border border-teal-700/80">
              <button
                type="button"
                onClick={() => setStoreMode("retail")}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                  storeMode === "retail"
                    ? "bg-white text-teal-950 shadow-sm"
                    : "text-teal-200 hover:text-white"
                }`}
              >
                <Store className="h-3 w-3" />
                {t(lang, "retailMode")}
              </button>
              <button
                type="button"
                onClick={() => setStoreMode("hospital")}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                  storeMode === "hospital"
                    ? "bg-emerald-400 text-teal-950 shadow-sm font-semibold"
                    : "text-teal-200 hover:text-white"
                }`}
              >
                <Building2 className="h-3 w-3" />
                {t(lang, "hospitalMode")}
              </button>
            </div>

            {/* Bilingual Toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="inline-flex items-center gap-1 rounded-md border border-teal-700 bg-teal-800/70 px-2 py-1 text-[11px] font-semibold text-white hover:bg-teal-700 transition-colors"
              title="Switch Language (English / Hindi)"
            >
              <Languages className="h-3.5 w-3.5 text-emerald-300" />
              {lang === "en" ? "हिन्दी" : "English"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <span className="text-xl font-bold leading-none">+</span>
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-900 text-sm sm:text-base truncate leading-tight">
                {lang === "hi" ? profile.storeNameHi : profile.storeName}
              </p>
              <p className="text-[11px] text-slate-500 font-mono truncate">
                DL: {profile.licenseForm20}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-teal-50 text-teal-800"
                      : item.highlight
                      ? "text-teal-700 hover:bg-teal-50/70"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.highlight && (
                    <Badge className="ml-0.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-[10px] px-1.5 py-0 h-4 border-0">
                      PRO
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setInspectorOpen(true)}
              className="border-teal-200 bg-teal-50/60 text-teal-900 hover:bg-teal-100/80 font-medium"
            >
              <ShieldCheck className="h-4 w-4 mr-1.5 text-teal-700" />
              <span className="hidden sm:inline">{t(lang, "inspectorVerify")}</span>
              <span className="sm:hidden">Verify</span>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active ? "bg-teal-50 text-teal-800" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.highlight && (
                    <Badge className="bg-teal-600 text-white text-[10px]">PRO</Badge>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <InspectorVerifyDialog open={inspectorOpen} onOpenChange={setInspectorOpen} />
    </>
  );
}
