"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Printer,
  ShieldCheck,
  AlertTriangle,
  UserCheck,
  Building2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { usePharmacy } from "@/context/pharmacy-context";
import { t } from "@/lib/i18n";

interface InspectorVerifyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InspectorVerifyDialog({
  open,
  onOpenChange,
}: InspectorVerifyDialogProps) {
  const { profile, medicines, auditLogs, compliance, storeMode, lang } = usePharmacy();

  const formattedLastUpdate = new Date(profile.lastStockUpdatedAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  const inStockCount = medicines.filter((m) => m.stockStatus === "in_stock").length;
  const lowStockCount = medicines.filter((m) => m.stockStatus === "low_stock").length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 text-teal-700 mb-1">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              FSDA/OC/2026-27/3208 • Uttar Pradesh
            </span>
          </div>
          <DialogTitle className="text-xl">{t(lang, "inspectorTitle")}</DialogTitle>
          <DialogDescription>{t(lang, "inspectorSubtitle")}</DialogDescription>
        </DialogHeader>

        {/* Compliance Status Banner */}
        <div
          className={`rounded-lg border p-4 flex flex-wrap items-center justify-between gap-3 ${
            compliance.level === "compliant"
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : compliance.level === "warning"
              ? "bg-amber-50 border-amber-200 text-amber-950"
              : "bg-red-50 border-red-200 text-red-950"
          }`}
        >
          <div className="flex items-center gap-3">
            {compliance.level === "compliant" ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="h-7 w-7 text-amber-600 shrink-0" />
            )}
            <div>
              <p className="font-semibold text-sm">
                {compliance.level === "overdue"
                  ? t(lang, "overdue")
                  : t(lang, "compliantWeekly")}
              </p>
              <p className="text-xs opacity-80">
                {t(lang, "lastUpdated")}: <strong>{formattedLastUpdate}</strong> •{" "}
                {compliance.daysRemaining}d {compliance.hoursRemaining}h left in 7-day cycle
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className="bg-white/80 font-mono text-xs border-emerald-300 text-emerald-800"
          >
            {storeMode === "hospital" ? "HOSPITAL PTR/PTC ACTIVE" : "RETAIL DISCLOSURE"}
          </Badge>
        </div>

        {/* Core Verification Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border bg-slate-50 p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase">
              <Building2 className="h-3.5 w-3.5 text-teal-700" />
              {t(lang, "inspectorStoreLicence")}
            </div>
            <p className="font-semibold text-slate-900">
              {lang === "hi" ? profile.storeNameHi : profile.storeName}
            </p>
            <p className="text-xs text-slate-600">
              {lang === "hi" ? profile.addressLineHi : profile.addressLine}, {profile.district} – {profile.pincode}
            </p>
            <div className="pt-1 space-y-0.5 text-xs font-mono">
              <p>Form 20: <strong>{profile.licenseForm20}</strong></p>
              <p>Form 21: <strong>{profile.licenseForm21}</strong></p>
              <p>{t(lang, "validUpto")}: <strong>{profile.licenseValidUpto}</strong></p>
            </div>
          </div>

          <div className="rounded-lg border bg-slate-50 p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase">
              <UserCheck className="h-3.5 w-3.5 text-teal-700" />
              {t(lang, "inspectorPharmacistInventory")}
            </div>
            <p className="font-semibold text-slate-900">
              {profile.pharmacistName} ({profile.pharmacistQualification})
            </p>
            <p className="text-xs font-mono text-teal-800">
              UPPC Reg: <strong>{profile.pharmacistUppcReg}</strong>
            </p>
            <p className="text-xs text-slate-600">
              {t(lang, "licenseHolder")}: {profile.licenseHolderName}
            </p>
            <div className="pt-1 flex flex-wrap gap-1.5">
              <Badge variant="secondary" className="text-xs">
                {t(lang, "inspectorTotalSkus")}: {medicines.length}
              </Badge>
              <Badge className="bg-emerald-600 text-white text-xs">
                {t(lang, "inStock")}: {inStockCount}
              </Badge>
              <Badge variant="outline" className="text-amber-700 border-amber-300 text-xs">
                {t(lang, "lowStock")}: {lowStockCount}
              </Badge>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {[
            t(lang, "checkForm2021"),
            t(lang, "checkUppcPhoto"),
            t(lang, "checkWeeklyLog"),
            storeMode === "hospital" ? t(lang, "checkPtrPtc") : t(lang, "checkCounterQr"),
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50/60 px-2.5 py-2 text-emerald-900 font-medium"
            >
              <FileCheck2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="leading-tight">{item}</span>
            </div>
          ))}
        </div>

        <Separator />

        {/* Audit Trail */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-teal-700" />
              {t(lang, "auditLogTitle")}
            </h4>
            <span className="text-xs text-slate-500">
              Showing latest {Math.min(auditLogs.length, 6)} records
            </span>
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {auditLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between gap-3 rounded-md border bg-white p-2.5 text-xs"
              >
                <div className="space-y-0.5">
                  <p className="font-medium text-slate-900">{log.summary}</p>
                  <p className="text-slate-500">
                    By {log.performedBy} • {log.itemsCount} SKUs
                  </p>
                </div>
                <span className="text-slate-500 font-mono shrink-0">
                  {new Date(log.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            {t(lang, "inspectorClose")}
          </Button>
          <Button
            size="sm"
            className="bg-teal-700 hover:bg-teal-800 text-white"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4 mr-1.5" />
            {t(lang, "printSnapshot")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
