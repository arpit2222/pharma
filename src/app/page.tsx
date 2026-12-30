"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileBadge2,
  FileCheck2,
  HeartPulse,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Pill,
  QrCode,
  Search,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Store,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";
import { DrugSchedule, StockStatus } from "@/lib/types";
import { InspectorVerifyDialog } from "@/components/inspector-verify-dialog";
import { HeroShowcase } from "@/components/hero-showcase";

function formatINR(amount: number) {
  return `₹${amount.toFixed(2)}`;
}

function getScheduleBadge(schedule: DrugSchedule) {
  switch (schedule) {
    case "OTC":
      return (
        <Badge variant="outline" className="text-[10px] border-emerald-200 bg-emerald-50 text-emerald-800">
          OTC
        </Badge>
      );
    case "H":
      return (
        <Badge variant="outline" className="text-[10px] border-blue-200 bg-blue-50 text-blue-800">
          Rx • Sch H
        </Badge>
      );
    case "H1":
      return (
        <Badge variant="outline" className="text-[10px] border-amber-300 bg-amber-50 text-amber-900">
          Rx • Sch H1
        </Badge>
      );
    case "X":
      return (
        <Badge variant="outline" className="text-[10px] border-red-300 bg-red-50 text-red-900">
          Rx • Sch X
        </Badge>
      );
  }
}

export default function PublicCompliancePortalPage() {
  const { profile, medicines, storeMode, setStoreMode, lang, compliance } = usePharmacy();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(medicines.map((m) => m.category));
    return Array.from(set).sort();
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesQuery =
        !q ||
        m.brandName.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "all" || m.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || m.stockStatus === selectedStatus;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [medicines, searchQuery, selectedCategory, selectedStatus]);

  const stats = useMemo(() => {
    const inStock = medicines.filter((m) => m.stockStatus === "in_stock").length;
    const lowStock = medicines.filter((m) => m.stockStatus === "low_stock").length;
    const outOfStock = medicines.filter((m) => m.stockStatus === "out_of_stock").length;
    return { total: medicines.length, inStock, lowStock, outOfStock };
  }, [medicines]);

  const saltCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of medicines) {
      const key = m.genericName.trim().toLowerCase();
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [medicines]);

  const lastUpdatedFormatted = new Date(profile.lastStockUpdatedAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  const scrollToStock = () => {
    const el = document.getElementById("live-stock");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToStock();
  };

  const renderStatusBadge = (status: StockStatus, qty: number) => {
    if (status === "in_stock") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-800 whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {t(lang, "inStock")} ({qty})
        </span>
      );
    }
    if (status === "low_stock") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          {t(lang, "lowStock")} ({qty})
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-xs font-medium text-red-700 whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        {t(lang, "outOfStock")}
      </span>
    );
  };

  const quickChips = [
    "Paracetamol",
    "Diabetes Care",
    "Cardiac & BP",
    "Antibiotics",
    "Hospital Injectables",
  ];

  const careServices = [
    {
      icon: FileCheck2,
      title: t(lang, "service1Title"),
      desc: t(lang, "service1Desc"),
      cardBg: "bg-[#eefaf3] border-emerald-200/70",
      accent: "bg-white text-emerald-700 shadow-2xs",
    },
    {
      icon: HeartPulse,
      title: t(lang, "service2Title"),
      desc: t(lang, "service2Desc"),
      cardBg: "bg-[#fef8eb] border-amber-200/70",
      accent: "bg-white text-amber-700 shadow-2xs",
    },
    {
      icon: Snowflake,
      title: t(lang, "service3Title"),
      desc: t(lang, "service3Desc"),
      cardBg: "bg-[#eef7fe] border-sky-200/70",
      accent: "bg-white text-sky-700 shadow-2xs",
    },
    {
      icon: Stethoscope,
      title: t(lang, "service4Title"),
      desc: t(lang, "service4Desc"),
      cardBg: "bg-[#f5f1fe] border-violet-200/70",
      accent: "bg-white text-violet-700 shadow-2xs",
    },
  ];

  return (
    <div className="space-y-12 pb-10">
      {/* =====================================================================
          1. 3-MODE SWITCHABLE PINTEREST-INSPIRED WEBSITE HERO
      ====================================================================== */}
      <HeroShowcase
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleHeroSearchSubmit}
        onOpenInspector={() => setInspectorOpen(true)}
        lastUpdatedFormatted={lastUpdatedFormatted}
        stats={stats}
      />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* =====================================================================
            2. PATIENT CARE & SERVICES STRIP (PASTEL CARDS)
        ====================================================================== */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t(lang, "servicesTitle")}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{t(lang, "servicesSubtitle")}</p>
            </div>
            <a
              href="#credentials"
              className="text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-900 inline-flex items-center gap-1"
            >
              {t(lang, "viewCredentialsLink")}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {careServices.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className={`rounded-2xl border p-5 space-y-3 shadow-2xs hover:shadow-md transition-all ${srv.cardBg}`}
                >
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center ${srv.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{srv.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            3. LIVE PUBLIC MEDICINE STOCK & PRICING DIRECTORY (UP FSDA CORE)
        ====================================================================== */}
        <section id="live-stock" className="scroll-mt-20 space-y-4">
          <Card className="border-slate-200/90 shadow-xs overflow-hidden">
            <CardHeader className="pb-4 space-y-4 bg-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className="bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-50 text-[11px]">
                      <Pill className="h-3 w-3 mr-1" />
                      {t(lang, "liveWeeklyStock")}
                    </Badge>
                    <span className="text-xs text-slate-500">
                      {stats.total} {t(lang, "publishedSkus")}
                    </span>
                  </div>
                  <CardTitle className="text-lg sm:text-2xl text-slate-900">
                    {t(lang, "inventoryTitle")}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {storeMode === "hospital"
                      ? t(lang, "inventorySubtitleHospital")
                      : t(lang, "inventorySubtitleRetail")}
                  </CardDescription>
                </div>

                {/* Inline Mode Switcher */}
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
                  <button
                    type="button"
                    onClick={() => setStoreMode("retail")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      storeMode === "retail"
                        ? "bg-white text-teal-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t(lang, "retailMode")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoreMode("hospital")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      storeMode === "hospital"
                        ? "bg-teal-700 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t(lang, "hospitalMode")} (PTR/PTC)
                  </button>
                </div>
              </div>

              {/* Search & Filters */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t(lang, "searchPlaceholder")}
                    className="pl-9 bg-white"
                  />
                </div>
                <div className="md:col-span-3">
                  <Select
                    value={selectedCategory}
                    onValueChange={(v) => setSelectedCategory(v ?? "all")}
                  >
                    <SelectTrigger className="bg-white w-full">
                      <SelectValue placeholder={t(lang, "allCategories")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t(lang, "allCategories")}</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-3">
                  <Select
                    value={selectedStatus}
                    onValueChange={(v) => setSelectedStatus(v ?? "all")}
                  >
                    <SelectTrigger className="bg-white w-full">
                      <SelectValue placeholder={t(lang, "allStatus")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t(lang, "allStatus")}</SelectItem>
                      <SelectItem value="in_stock">{t(lang, "inStock")}</SelectItem>
                      <SelectItem value="low_stock">{t(lang, "lowStock")}</SelectItem>
                      <SelectItem value="out_of_stock">{t(lang, "outOfStock")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Quick Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 mr-1">{t(lang, "quickFilterLabel")}</span>
                {quickChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSearchQuery(searchQuery === chip ? "" : chip)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium border transition-colors ${
                      searchQuery === chip
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-teal-50 hover:border-teal-200"
                    }`}
                  >
                    {chip}
                  </button>
                ))}
                {(searchQuery || selectedCategory !== "all" || selectedStatus !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedStatus("all");
                    }}
                    className="text-xs text-teal-700 font-medium underline ml-2"
                  >
                    {t(lang, "clearFilters")}
                  </button>
                )}
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto border-t border-slate-100">
                <Table className="[&_th]:px-2 [&_td]:px-2 text-xs">
                  <TableHeader className="bg-slate-50/90">
                    <TableRow>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colMedicine")}
                      </TableHead>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colManufacturer")}
                      </TableHead>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colPackSchedule")} / {t(lang, "colBatchExpiry")}
                      </TableHead>
                      <TableHead className="text-right font-semibold text-slate-700">
                        {t(lang, "colMrp")}
                      </TableHead>
                      {storeMode === "hospital" && (
                        <>
                          <TableHead className="text-right font-semibold text-teal-900 bg-teal-50/60">
                            {t(lang, "colPtr")}
                          </TableHead>
                          <TableHead className="text-right font-semibold text-teal-900 bg-teal-50/60">
                            {t(lang, "colPtc")}
                          </TableHead>
                          <TableHead className="text-right font-semibold text-emerald-900 bg-emerald-50/50">
                            {t(lang, "colSavings")}
                          </TableHead>
                        </>
                      )}
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colStatus")}
                      </TableHead>
                      <TableHead className="text-right font-semibold text-slate-700">
                        Ask
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMedicines.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={storeMode === "hospital" ? 9 : 6}
                          className="text-center py-10 text-slate-500"
                        >
                          {t(lang, "noMedicinesFound")}
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredMedicines.map((med) => {
                        const savingsAmt = Math.max(0, med.mrp - med.ptc);
                        const savingsPct =
                          med.mrp > 0 ? Math.round((savingsAmt / med.mrp) * 100) : 0;
                        const hasSaltAlt =
                          (saltCounts.get(med.genericName.trim().toLowerCase()) ?? 0) > 1;
                        return (
                          <TableRow key={med.id} className="hover:bg-slate-50/70">
                            <TableCell className="max-w-[240px]">
                              <p className="font-semibold text-slate-900 text-sm truncate">
                                {med.brandName}
                              </p>
                              <p className="text-xs text-slate-500 truncate">{med.genericName}</p>
                              {hasSaltAlt && (
                                <button
                                  type="button"
                                  onClick={() => setSearchQuery(med.genericName)}
                                  className="mt-1 inline-flex items-center text-[10px] font-semibold text-teal-700 hover:text-teal-900 underline underline-offset-2"
                                >
                                  {t(lang, "compareSalt")}
                                </button>
                              )}
                            </TableCell>
                            <TableCell className="text-xs text-slate-700 max-w-[165px]">
                              <p className="font-medium truncate">{med.manufacturer}</p>
                              <p className="text-slate-400 truncate">{med.category}</p>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs text-slate-700">{med.packSize}</span>
                                {getScheduleBadge(med.schedule)}
                              </div>
                              <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                                {med.batchNumber} • Exp {med.expiryDate}
                              </p>
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs sm:text-sm font-medium text-slate-800 whitespace-nowrap">
                              {formatINR(med.mrp)}
                            </TableCell>
                            {storeMode === "hospital" && (
                              <>
                                <TableCell className="text-right font-mono text-xs sm:text-sm text-teal-900 bg-teal-50/30 whitespace-nowrap">
                                  {formatINR(med.ptr)}
                                </TableCell>
                                <TableCell className="text-right font-mono text-xs sm:text-sm font-bold text-teal-950 bg-teal-50/30 whitespace-nowrap">
                                  {formatINR(med.ptc)}
                                </TableCell>
                                <TableCell className="text-right bg-emerald-50/20 whitespace-nowrap">
                                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 font-mono text-[11px]">
                                    -{savingsPct}%
                                  </Badge>
                                </TableCell>
                              </>
                            )}
                            <TableCell>
                              {renderStatusBadge(med.stockStatus, med.stockQty)}
                            </TableCell>
                            <TableCell className="text-right">
                              <a
                                href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
                                  `Hi ${profile.storeName}, is "${med.brandName}" (${med.genericName}) available at the counter?`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Inquire availability on WhatsApp"
                              >
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                                >
                                  <MessageCircle className="h-4 w-4" />
                                </Button>
                              </a>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-slate-100 border-t border-slate-100">
                {filteredMedicines.length === 0 ? (
                  <p className="text-center py-8 text-sm text-slate-500 px-4">
                    {t(lang, "noMedicinesFound")}
                  </p>
                ) : (
                  filteredMedicines.map((med) => {
                    const savingsPct =
                      med.mrp > 0 ? Math.round(((med.mrp - med.ptc) / med.mrp) * 100) : 0;
                    return (
                      <div key={med.id} className="p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-900 text-sm">{med.brandName}</p>
                            <p className="text-xs text-slate-600">{med.genericName}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {med.manufacturer} • {med.packSize}
                            </p>
                          </div>
                          {getScheduleBadge(med.schedule)}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          {renderStatusBadge(med.stockStatus, med.stockQty)}
                          <span className="text-[11px] font-mono text-slate-500">
                            Batch {med.batchNumber} • Exp {med.expiryDate}
                          </span>
                        </div>

                        <div
                          className={`grid gap-2 rounded-lg p-2.5 text-xs ${
                            storeMode === "hospital"
                              ? "grid-cols-3 bg-teal-50/60 border border-teal-100"
                              : "grid-cols-2 bg-slate-50 border border-slate-100"
                          }`}
                        >
                          <div>
                            <span className="text-slate-500 block">MRP</span>
                            <span className="font-mono font-semibold text-slate-900">
                              {formatINR(med.mrp)}
                            </span>
                          </div>
                          {storeMode === "hospital" ? (
                            <>
                              <div>
                                <span className="text-teal-700 block">PTR (Proc.)</span>
                                <span className="font-mono font-semibold text-teal-900">
                                  {formatINR(med.ptr)}
                                </span>
                              </div>
                              <div>
                                <span className="text-emerald-700 block">
                                  PTC (-{savingsPct}%)
                                </span>
                                <span className="font-mono font-bold text-emerald-900">
                                  {formatINR(med.ptc)}
                                </span>
                              </div>
                            </>
                          ) : (
                            <div className="flex items-center justify-end">
                              <a
                                href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
                                  `Hi ${profile.storeName}, is "${med.brandName}" available at the counter?`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-700 font-medium"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                Ask on WhatsApp
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Table Footer */}
              <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {t(lang, "showingResults")} <strong>{filteredMedicines.length}</strong>{" "}
                  {t(lang, "ofMedicines")} ({medicines.length} total)
                </span>
                <span>{t(lang, "genericAltHint")}</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* =====================================================================
            4. OFFICIAL UP FSDA LICENCE & PHARMACIST CREDENTIALS SECTION
        ====================================================================== */}
        <section id="credentials" className="scroll-mt-20 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <Badge
                variant="outline"
                className="border-teal-200 bg-teal-50 text-teal-800 text-xs"
              >
                <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                {t(lang, "transparencySectionBadge")}
              </Badge>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t(lang, "transparencySectionTitle")}
              </h2>
              <p className="text-sm text-slate-600">{t(lang, "transparencySectionDesc")}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setInspectorOpen(true)}
              className="border-teal-200 bg-white text-teal-900 hover:bg-teal-50 self-start"
            >
              <ShieldCheck className="h-4 w-4 mr-1.5 text-teal-700" />
              {t(lang, "inspectorVerify")}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Store & Licence Card */}
            <Card className="lg:col-span-7 border-slate-200/90 shadow-xs">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base sm:text-lg flex items-center gap-2 text-slate-900">
                    <FileBadge2 className="h-5 w-5 text-teal-700" />
                    {t(lang, "storeDetailsTitle")}
                  </CardTitle>
                  <Badge
                    variant="secondary"
                    className="font-mono text-[11px] bg-teal-50 text-teal-900"
                  >
                    Valid Upto {profile.licenseValidUpto}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3">
                    <p className="text-[11px] font-medium text-slate-500 uppercase">
                      {t(lang, "form20Label")}
                    </p>
                    <p className="font-mono font-bold text-sm text-teal-900 mt-0.5">
                      {profile.licenseForm20}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3">
                    <p className="text-[11px] font-medium text-slate-500 uppercase">
                      {t(lang, "form21Label")}
                    </p>
                    <p className="font-mono font-bold text-sm text-teal-900 mt-0.5">
                      {profile.licenseForm21}
                    </p>
                  </div>
                </div>

                {storeMode === "hospital" && profile.hospitalName && (
                  <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-3 flex items-center gap-2.5 text-sm">
                    <Building2 className="h-4 w-4 text-teal-700 shrink-0" />
                    <div>
                      <span className="text-xs font-semibold uppercase text-teal-700 block">
                        {t(lang, "hospitalAttachmentLabel")}
                      </span>
                      <span className="font-semibold text-teal-950">{profile.hospitalName}</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                  <div>
                    <p className="text-xs text-slate-500">{t(lang, "licenseHolder")}</p>
                    <p className="font-semibold text-slate-900">{profile.licenseHolderName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{t(lang, "operatingHours")}</p>
                    <p className="font-medium text-slate-800">{profile.operatingHours}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-500">{t(lang, "registeredPremises")}</p>
                    <p className="font-medium text-slate-800">
                      {lang === "hi" ? profile.addressLineHi : profile.addressLine},{" "}
                      {profile.district}, {profile.state} – {profile.pincode}
                    </p>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                      <Phone className="h-3.5 w-3.5 text-teal-700" />
                      {profile.phone} • {profile.email}
                    </span>
                    <Link href="/qr-standee">
                      <Button variant="outline" size="sm" className="h-8 text-xs">
                        <QrCode className="h-3.5 w-3.5 mr-1.5 text-teal-700" />
                        {t(lang, "navQrStandee")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Registered Pharmacist Card */}
            <Card className="lg:col-span-5 border-slate-200/90 shadow-xs flex flex-col justify-between">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2 text-slate-900">
                  <UserCheck className="h-5 w-5 text-teal-700" />
                  {t(lang, "pharmacistTitle")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-24 w-24 rounded-xl border-2 border-teal-200 overflow-hidden bg-teal-50 shrink-0 shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.pharmacistPhotoUrl}
                      alt={profile.pharmacistName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 text-[11px] font-medium">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {t(lang, "onDutyVerified")}
                    </Badge>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {profile.pharmacistName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {t(lang, "qualificationLabel")}:{" "}
                      <strong>{profile.pharmacistQualification}</strong>
                    </p>
                    <div className="pt-1">
                      <span className="text-[11px] text-slate-500 block">
                        {t(lang, "uppcRegLabel")}
                      </span>
                      <span className="inline-block mt-0.5 rounded-md bg-teal-900 text-white font-mono text-xs font-semibold px-2.5 py-1">
                        {profile.pharmacistUppcReg}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Compact KPI Row */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                  <div className="rounded-lg bg-slate-50 p-2">
                    <p className="text-[10px] text-slate-500 uppercase">SKUs</p>
                    <p className="font-bold text-sm text-slate-900">{stats.total}</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50/70 p-2">
                    <p className="text-[10px] text-emerald-700 uppercase">In Stock</p>
                    <p className="font-bold text-sm text-emerald-800">{stats.inStock}</p>
                  </div>
                  <div className="rounded-lg bg-amber-50/70 p-2">
                    <p className="text-[10px] text-amber-700 uppercase">Valid Upto</p>
                    <p className="font-bold text-xs font-mono text-slate-900 whitespace-nowrap mt-0.5">
                      {profile.licenseValidUpto}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-teal-700 hover:bg-teal-800 text-white text-xs"
                    onClick={() => setInspectorOpen(true)}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
                    {t(lang, "inspectorVerify")}
                  </Button>
                  <a
                    href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
                      `Hello ${profile.storeName}, I would like to verify medicine availability / share a prescription.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-emerald-300 text-emerald-800 hover:bg-emerald-50 text-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5 mr-1.5 text-emerald-600" />
                      {t(lang, "heroCtaWhatsapp")}
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* =====================================================================
            5. VISIT OUR PHARMACY COUNTER (LOCAL BUSINESS WEBSITE CARD)
        ====================================================================== */}
        <section>
          <Card className="border-slate-200/90 bg-white shadow-xs">
            <CardContent className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  <span>{profile.district}, {profile.state} – {profile.pincode}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-emerald-700">{profile.operatingHours}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {t(lang, "visitTitle")}
                </h2>
                <p className="text-sm text-slate-600">{t(lang, "visitSubtitle")}</p>
                <p className="text-xs text-slate-500 pt-1">
                  {lang === "hi" ? profile.addressLineHi : profile.addressLine}, {profile.district}, {profile.state} – {profile.pincode}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                  <Button variant="outline" className="border-slate-300 text-slate-800">
                    <Phone className="h-4 w-4 mr-1.5 text-teal-700" />
                    {t(lang, "callPharmacy")}
                  </Button>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${profile.storeName}, ${profile.addressLine}, ${profile.district}, ${profile.state} ${profile.pincode}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-teal-700 hover:bg-teal-800 text-white">
                    <MapPin className="h-4 w-4 mr-1.5" />
                    {t(lang, "getDirections")}
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* =====================================================================
            6. GROWTH SUITE PITCH BANNER
        ====================================================================== */}
        <section>
          <div className="rounded-2xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-800 p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-md">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                Beyond Compliance • Pharmacy Growth Suite
              </div>
              <h2 className="text-lg sm:text-xl font-bold">
                Eliminate manual weekly CSV uploads with Auto-Synced POS Billing, WhatsApp Digital Bills & Loyalty Points
              </h2>
              <p className="text-sm text-teal-100">
                See how this compliance website scales into a complete Pharmacy OS with automated chronic refill reminders and WhatsApp prescription pickup.
              </p>
            </div>
            <Link href="/more-features" className="shrink-0">
              <Button size="lg" className="bg-white text-teal-950 hover:bg-teal-50 font-semibold">
                Explore Growth Suite
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <InspectorVerifyDialog open={inspectorOpen} onOpenChange={setInspectorOpen} />
    </div>
  );
}
