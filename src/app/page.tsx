"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileBadge2,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Pill,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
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

  const lastUpdatedFormatted = new Date(profile.lastStockUpdatedAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  const renderStatusBadge = (status: StockStatus, qty: number) => {
    if (status === "in_stock") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {t(lang, "inStock")} ({qty})
        </span>
      );
    }
    if (status === "low_stock") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-medium text-amber-800">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          {t(lang, "lowStock")} ({qty})
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-xs font-medium text-red-700">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        {t(lang, "outOfStock")}
      </span>
    );
  };

  const quickChips = ["Paracetamol", "Diabetes Care", "Cardiac & BP", "Antibiotics", "Hospital Injectables"];

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Banner */}
      <section className="border-b border-teal-100 bg-gradient-to-b from-teal-50/90 via-white to-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white gap-1 px-2.5 py-0.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {t(lang, "verifiedActive")}
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-white border-teal-200 text-teal-800 font-medium"
                >
                  {storeMode === "hospital" ? (
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5" />
                      {t(lang, "hospitalMode")} (PTR / PTC Enabled)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Store className="h-3.5 w-3.5" />
                      {t(lang, "retailMode")}
                    </span>
                  )}
                </Badge>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {lang === "hi" ? profile.storeNameHi : profile.storeName}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 flex items-start gap-1.5">
                <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-1" />
                <span>
                  {lang === "hi" ? profile.addressLineHi : profile.addressLine},{" "}
                  {profile.district}, {profile.state} – {profile.pincode}
                </span>
              </p>
            </div>

            {/* Live 7-Day Weekly Freshness Pill */}
            <div
              className={`rounded-xl border p-4 min-w-[270px] shadow-xs ${
                compliance.level === "compliant"
                  ? "bg-white border-emerald-200"
                  : compliance.level === "warning"
                  ? "bg-amber-50 border-amber-300"
                  : "bg-red-50 border-red-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-1">
                  <CalendarClock className="h-3.5 w-3.5 text-teal-700" />
                  {t(lang, "lastUpdated")}
                </span>
                {compliance.level === "compliant" ? (
                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 text-[10px]">
                    ≤ 7 Days OK
                  </Badge>
                ) : (
                  <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100 text-[10px]">
                    <AlertTriangle className="h-3 w-3 mr-0.5" />
                    Due Soon
                  </Badge>
                )}
              </div>
              <p className="text-sm font-bold text-slate-900">{lastUpdatedFormatted}</p>
              <p className="text-xs text-slate-600 mt-1">
                {compliance.level === "overdue" ? (
                  <span className="text-red-700 font-semibold">{t(lang, "overdue")}</span>
                ) : (
                  <>
                    {t(lang, "daysRemaining")}:{" "}
                    <strong className="text-teal-800">
                      {compliance.daysRemaining} {t(lang, "days")} {compliance.hoursRemaining}h
                    </strong>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Quick KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Pill className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Published SKUs</p>
                <p className="text-lg font-bold text-slate-900">{stats.total}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <PackageCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{t(lang, "inStock")}</p>
                <p className="text-lg font-bold text-emerald-700">{stats.inStock}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{t(lang, "lowStock")}</p>
                <p className="text-lg font-bold text-amber-700">{stats.lowStock}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <FileBadge2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{t(lang, "validUpto")}</p>
                <p className="text-sm sm:text-base font-bold text-slate-900 font-mono whitespace-nowrap">
                  {profile.licenseValidUpto}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Mandatory Identity Cards: Drug Licence + Registered Pharmacist */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Store & Licence Card */}
          <Card className="lg:col-span-7 border-slate-200/90 shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2 text-slate-900">
                  <FileBadge2 className="h-5 w-5 text-teal-700" />
                  {t(lang, "storeDetailsTitle")}
                </CardTitle>
                <Badge variant="secondary" className="font-mono text-[11px] bg-teal-50 text-teal-900">
                  UP FSDA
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
          <Card className="lg:col-span-5 border-slate-200/90 shadow-xs">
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
                    {t(lang, "qualificationLabel")}: <strong>{profile.pharmacistQualification}</strong>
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

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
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
                    WhatsApp Pharmacy
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Public Medicine Stock & Pricing Directory */}
        <section className="space-y-4">
          <Card className="border-slate-200/90 shadow-xs">
            <CardHeader className="pb-4 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <CardTitle className="text-lg sm:text-xl text-slate-900">
                    {t(lang, "inventoryTitle")}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {storeMode === "hospital"
                      ? t(lang, "inventorySubtitleHospital")
                      : t(lang, "inventorySubtitleRetail")}
                  </CardDescription>
                </div>

                {/* Inline Mode Switcher for easy client demo */}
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
                  <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v ?? "all")}>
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
                  <Select value={selectedStatus} onValueChange={(v) => setSelectedStatus(v ?? "all")}>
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
                <span className="text-xs text-slate-500 mr-1">Quick filter:</span>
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
                    Clear filters
                  </button>
                )}
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto border-t border-slate-100">
                <Table className="[&_th]:px-2.5 [&_td]:px-2.5">
                  <TableHeader className="bg-slate-50/90">
                    <TableRow>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colMedicine")}
                      </TableHead>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colManufacturer")}
                      </TableHead>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colPackSchedule")}
                      </TableHead>
                      <TableHead className="font-semibold text-slate-700">
                        {t(lang, "colBatchExpiry")}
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
                          colSpan={storeMode === "hospital" ? 10 : 7}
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
                        return (
                          <TableRow key={med.id} className="hover:bg-slate-50/70">
                            <TableCell>
                              <p className="font-semibold text-slate-900 text-sm">
                                {med.brandName}
                              </p>
                              <p className="text-xs text-slate-500">{med.genericName}</p>
                            </TableCell>
                            <TableCell className="text-xs text-slate-700">
                              <p className="font-medium">{med.manufacturer}</p>
                              <p className="text-slate-400">{med.category}</p>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <p className="text-xs text-slate-700">{med.packSize}</p>
                                {getScheduleBadge(med.schedule)}
                              </div>
                            </TableCell>
                            <TableCell className="font-mono text-xs text-slate-600">
                              <p>{med.batchNumber}</p>
                              <p className="text-slate-400">Exp: {med.expiryDate}</p>
                            </TableCell>
                            <TableCell className="text-right font-mono text-sm font-medium text-slate-800">
                              {formatINR(med.mrp)}
                            </TableCell>
                            {storeMode === "hospital" && (
                              <>
                                <TableCell className="text-right font-mono text-sm text-teal-900 bg-teal-50/30">
                                  {formatINR(med.ptr)}
                                </TableCell>
                                <TableCell className="text-right font-mono text-sm font-bold text-teal-950 bg-teal-50/30">
                                  {formatINR(med.ptc)}
                                </TableCell>
                                <TableCell className="text-right bg-emerald-50/20">
                                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 font-mono text-[11px]">
                                    -{savingsPct}%
                                  </Badge>
                                </TableCell>
                              </>
                            )}
                            <TableCell>{renderStatusBadge(med.stockStatus, med.stockQty)}</TableCell>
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

              {/* Mobile Card View (Optimized for Counter QR Scan on Phones) */}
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

        {/* Subtle Pitch Banner to Growth Suite */}
        <section>
          <div className="rounded-2xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-800 p-6 sm:p-7 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                Beyond Compliance • Pharmacy Growth Suite
              </div>
              <h2 className="text-lg sm:text-xl font-bold">
                Eliminate manual weekly CSV uploads with Auto-Synced POS Billing, WhatsApp Digital Bills & Loyalty Points
              </h2>
              <p className="text-sm text-teal-100">
                See how this UP FSDA portal scales into a complete Pharmacy OS with automated chronic refill reminders and WhatsApp prescription pickup.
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
