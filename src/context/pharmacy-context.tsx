"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_MEDICINES,
  INITIAL_PHARMACY_PROFILE,
} from "@/lib/demo-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  ComplianceAuditLog,
  DrugSchedule,
  Language,
  MedicineItem,
  PharmacyProfile,
  StockStatus,
  StoreMode,
} from "@/lib/types";

const STORAGE_KEY = "up_fsda_pharma_demo_v1";
const DEFAULT_SLUG = "arogya-care-lucknow";

interface PersistedState {
  profile: PharmacyProfile;
  medicines: MedicineItem[];
  auditLogs: ComplianceAuditLog[];
}

export interface ComplianceStatus {
  daysSinceUpdate: number;
  daysRemaining: number;
  hoursRemaining: number;
  level: "compliant" | "warning" | "overdue";
}

interface PharmacyContextValue {
  profile: PharmacyProfile;
  medicines: MedicineItem[];
  auditLogs: ComplianceAuditLog[];
  storeMode: StoreMode;
  setStoreMode: (mode: StoreMode) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  isSupabaseConnected: boolean;
  syncStatus: "demo" | "syncing" | "live" | "error";
  compliance: ComplianceStatus;
  updateProfile: (updates: Partial<PharmacyProfile>) => Promise<void>;
  addOrUpdateMedicine: (item: MedicineItem) => Promise<void>;
  deleteMedicine: (id: string) => Promise<void>;
  bulkImportMedicines: (items: MedicineItem[], sourceLabel?: string) => Promise<void>;
  markStockVerifiedNow: () => Promise<void>;
  resetDemoData: () => void;
}

const PharmacyContext = createContext<PharmacyContextValue | null>(null);

function mapDbPharmacy(row: Record<string, unknown>): PharmacyProfile {
  return {
    id: String(row.id),
    slug: String(row.slug),
    storeName: String(row.store_name),
    storeNameHi: String(row.store_name_hi),
    storeType: (row.store_type === "retail" ? "retail" : "hospital") as StoreMode,
    hospitalName: String(row.hospital_name ?? ""),
    licenseForm20: String(row.license_form_20),
    licenseForm21: String(row.license_form_21),
    licenseValidUpto: String(row.license_valid_upto),
    licenseHolderName: String(row.license_holder_name),
    addressLine: String(row.address_line),
    addressLineHi: String(row.address_line_hi ?? row.address_line),
    district: String(row.district),
    state: String(row.state),
    pincode: String(row.pincode),
    phone: String(row.phone),
    whatsappNumber: String(row.whatsapp_number),
    email: String(row.email ?? ""),
    operatingHours: String(row.operating_hours),
    pharmacistName: String(row.pharmacist_name),
    pharmacistQualification: String(row.pharmacist_qualification),
    pharmacistUppcReg: String(row.pharmacist_uppc_reg),
    pharmacistPhotoUrl:
      (row.pharmacist_photo_url as string | null) ||
      INITIAL_PHARMACY_PROFILE.pharmacistPhotoUrl,
    lastStockUpdatedAt: String(row.last_stock_updated_at),
  };
}

function mapDbMedicine(row: Record<string, unknown>): MedicineItem {
  return {
    id: String(row.id),
    brandName: String(row.brand_name),
    genericName: String(row.generic_name),
    manufacturer: String(row.manufacturer),
    category: String(row.category),
    dosageForm: String(row.dosage_form),
    packSize: String(row.pack_size),
    schedule: (row.schedule as DrugSchedule) || "OTC",
    batchNumber: String(row.batch_number),
    expiryDate: String(row.expiry_date),
    stockQty: Number(row.stock_qty) || 0,
    stockStatus: (row.stock_status as StockStatus) || "in_stock",
    mrp: Number(row.mrp) || 0,
    ptr: Number(row.ptr) || 0,
    ptc: Number(row.ptc) || 0,
    updatedAt: String(row.updated_at),
  };
}

function mapDbAuditLog(row: Record<string, unknown>): ComplianceAuditLog {
  return {
    id: String(row.id),
    actionType: row.action_type as ComplianceAuditLog["actionType"],
    summary: String(row.summary),
    itemsCount: Number(row.items_count) || 0,
    performedBy: String(row.performed_by),
    createdAt: String(row.created_at),
  };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function PharmacyProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<PharmacyProfile>(INITIAL_PHARMACY_PROFILE);
  const [medicines, setMedicines] = useState<MedicineItem[]>(INITIAL_MEDICINES);
  const [auditLogs, setAuditLogs] = useState<ComplianceAuditLog[]>(INITIAL_AUDIT_LOGS);
  const [storeMode, setStoreMode] = useState<StoreMode>("hospital");
  const [lang, setLang] = useState<Language>("en");
  const [hydrated, setHydrated] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"demo" | "syncing" | "live" | "error">(
    isSupabaseConfigured ? "syncing" : "demo"
  );
  const [nowMs, setNowMs] = useState<number>(() =>
    new Date("2026-12-30T13:00:00+05:30").getTime()
  );

  // Load from Supabase if configured, otherwise hydrate from localStorage
  useEffect(() => {
    setNowMs(Date.now());
    const supabase = getSupabaseClient();

    if (supabase) {
      let cancelled = false;
      (async () => {
        try {
          setSyncStatus("syncing");
          const { data: pharmacyRow, error: pErr } = await supabase
            .from("pharmacies")
            .select("*")
            .eq("slug", DEFAULT_SLUG)
            .single();

          if (pErr || !pharmacyRow) {
            throw pErr ?? new Error("Pharmacy not found");
          }

          const mappedProfile = mapDbPharmacy(pharmacyRow as Record<string, unknown>);

          const [medsRes, logsRes] = await Promise.all([
            supabase
              .from("medicines")
              .select("*")
              .eq("pharmacy_id", mappedProfile.id)
              .order("brand_name", { ascending: true }),
            supabase
              .from("compliance_audit_logs")
              .select("*")
              .eq("pharmacy_id", mappedProfile.id)
              .order("created_at", { ascending: false })
              .limit(25),
          ]);

          if (cancelled) return;

          setProfile(mappedProfile);
          setStoreMode(mappedProfile.storeType);
          if (medsRes.data) {
            setMedicines(
              medsRes.data.map((r) => mapDbMedicine(r as Record<string, unknown>))
            );
          }
          if (logsRes.data) {
            setAuditLogs(
              logsRes.data.map((r) => mapDbAuditLog(r as Record<string, unknown>))
            );
          }
          setSyncStatus("live");
        } catch {
          if (!cancelled) {
            setSyncStatus("error");
          }
        } finally {
          if (!cancelled) setHydrated(true);
        }
      })();
      return () => {
        cancelled = true;
      };
    }

    // Demo fallback via localStorage
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: PersistedState = JSON.parse(raw);
        if (parsed.profile) {
          setProfile(parsed.profile);
          setStoreMode(parsed.profile.storeType);
        }
        if (Array.isArray(parsed.medicines) && parsed.medicines.length > 0) {
          setMedicines(parsed.medicines);
        }
        if (Array.isArray(parsed.auditLogs)) {
          setAuditLogs(parsed.auditLogs);
        }
      }
    } catch {
      // ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist to localStorage only in demo mode
  useEffect(() => {
    if (!hydrated || isSupabaseConfigured) return;
    try {
      const state: PersistedState = { profile, medicines, auditLogs };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [profile, medicines, auditLogs, hydrated]);

  const compliance = useMemo<ComplianceStatus>(() => {
    const lastMs = new Date(profile.lastStockUpdatedAt).getTime();
    const diffMs = Math.max(0, nowMs - lastMs);
    const totalWindowMs = 7 * 24 * 60 * 60 * 1000;
    const remainingMs = totalWindowMs - diffMs;
    const daysSinceUpdate = Math.floor(diffMs / (24 * 60 * 60 * 1000));
    const daysRemaining = Math.max(0, Math.floor(remainingMs / (24 * 60 * 60 * 1000)));
    const hoursRemaining = Math.max(
      0,
      Math.floor((remainingMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    );

    let level: ComplianceStatus["level"] = "compliant";
    if (remainingMs <= 0) {
      level = "overdue";
    } else if (daysSinceUpdate >= 5) {
      level = "warning";
    }

    return { daysSinceUpdate, daysRemaining, hoursRemaining, level };
  }, [profile.lastStockUpdatedAt, nowMs]);

  const recordAudit = async (
    pharmacyId: string,
    actionType: ComplianceAuditLog["actionType"],
    summary: string,
    itemsCount: number,
    performedBy: string
  ) => {
    const nowIso = new Date().toISOString();
    const localEntry: ComplianceAuditLog = {
      id: `log-${Date.now()}`,
      actionType,
      summary,
      itemsCount,
      performedBy,
      createdAt: nowIso,
    };
    setAuditLogs((prev) => [localEntry, ...prev]);

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(pharmacyId)) {
      const { data } = await supabase
        .from("compliance_audit_logs")
        .insert({
          pharmacy_id: pharmacyId,
          action_type: actionType,
          summary,
          items_count: itemsCount,
          performed_by: performedBy,
        })
        .select("*")
        .single();
      if (data) {
        const mapped = mapDbAuditLog(data as Record<string, unknown>);
        setAuditLogs((prev) => [mapped, ...prev.filter((l) => l.id !== localEntry.id)]);
      }
    }
  };

  const updateProfile = async (updates: Partial<PharmacyProfile>) => {
    const next = { ...profile, ...updates };
    setProfile(next);
    if (updates.storeType) {
      setStoreMode(updates.storeType);
    }

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(profile.id)) {
      await supabase
        .from("pharmacies")
        .update({
          store_name: next.storeName,
          store_name_hi: next.storeNameHi,
          store_type: next.storeType,
          hospital_name: next.hospitalName,
          license_form_20: next.licenseForm20,
          license_form_21: next.licenseForm21,
          license_valid_upto: next.licenseValidUpto,
          license_holder_name: next.licenseHolderName,
          address_line: next.addressLine,
          address_line_hi: next.addressLineHi,
          pharmacist_name: next.pharmacistName,
          pharmacist_qualification: next.pharmacistQualification,
          pharmacist_uppc_reg: next.pharmacistUppcReg,
          updated_at: new Date().toISOString(),
        })
        .eq("id", profile.id);
    }

    await recordAudit(
      profile.id,
      "profile_update",
      "Updated pharmacy licence / pharmacist profile details",
      medicines.length,
      `${next.pharmacistName} (${next.pharmacistUppcReg})`
    );
  };

  const addOrUpdateMedicine = async (item: MedicineItem) => {
    const nowIso = new Date().toISOString();
    const stamped = { ...item, updatedAt: nowIso };
    const exists = medicines.some((m) => m.id === item.id);

    setMedicines((prev) =>
      exists ? prev.map((m) => (m.id === item.id ? stamped : m)) : [stamped, ...prev]
    );
    setProfile((prev) => ({ ...prev, lastStockUpdatedAt: nowIso }));
    setNowMs(Date.now());

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(profile.id)) {
      const payload = {
        pharmacy_id: profile.id,
        brand_name: item.brandName,
        generic_name: item.genericName,
        manufacturer: item.manufacturer,
        category: item.category,
        dosage_form: item.dosageForm,
        pack_size: item.packSize,
        schedule: item.schedule,
        batch_number: item.batchNumber,
        expiry_date: item.expiryDate,
        stock_qty: item.stockQty,
        stock_status: item.stockStatus,
        mrp: item.mrp,
        ptr: item.ptr,
        ptc: item.ptc,
        updated_at: nowIso,
      };

      if (exists && UUID_RE.test(item.id)) {
        await supabase.from("medicines").update(payload).eq("id", item.id);
      } else {
        const { data } = await supabase
          .from("medicines")
          .insert(payload)
          .select("*")
          .single();
        if (data) {
          const inserted = mapDbMedicine(data as Record<string, unknown>);
          setMedicines((prev) => prev.map((m) => (m.id === item.id ? inserted : m)));
        }
      }

      await supabase
        .from("pharmacies")
        .update({ last_stock_updated_at: nowIso })
        .eq("id", profile.id);
    }

    await recordAudit(
      profile.id,
      "manual_update",
      `Updated stock/pricing for ${item.brandName} (${item.genericName})`,
      exists ? medicines.length : medicines.length + 1,
      `${profile.pharmacistName} (${profile.pharmacistUppcReg})`
    );
  };

  const deleteMedicine = async (id: string) => {
    const nowIso = new Date().toISOString();
    const target = medicines.find((m) => m.id === id);
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    setProfile((prev) => ({ ...prev, lastStockUpdatedAt: nowIso }));

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(profile.id) && UUID_RE.test(id)) {
      await supabase.from("medicines").delete().eq("id", id);
      await supabase
        .from("pharmacies")
        .update({ last_stock_updated_at: nowIso })
        .eq("id", profile.id);
    }

    if (target) {
      await recordAudit(
        profile.id,
        "manual_update",
        `Removed ${target.brandName} from active stock list`,
        Math.max(0, medicines.length - 1),
        `${profile.pharmacistName} (${profile.pharmacistUppcReg})`
      );
    }
  };

  const bulkImportMedicines = async (
    items: MedicineItem[],
    sourceLabel = "CSV Bulk Upload"
  ) => {
    const nowIso = new Date().toISOString();
    const stamped = items.map((m) => ({ ...m, updatedAt: nowIso }));
    setMedicines((prev) => {
      const byBrand = new Map(prev.map((m) => [m.brandName.toLowerCase(), m]));
      for (const item of stamped) {
        byBrand.set(item.brandName.toLowerCase(), item);
      }
      return Array.from(byBrand.values());
    });
    setProfile((prev) => ({ ...prev, lastStockUpdatedAt: nowIso }));
    setNowMs(Date.now());

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(profile.id)) {
      const rows = items.map((item) => ({
        pharmacy_id: profile.id,
        brand_name: item.brandName,
        generic_name: item.genericName,
        manufacturer: item.manufacturer,
        category: item.category,
        dosage_form: item.dosageForm,
        pack_size: item.packSize,
        schedule: item.schedule,
        batch_number: item.batchNumber,
        expiry_date: item.expiryDate,
        stock_qty: item.stockQty,
        stock_status: item.stockStatus,
        mrp: item.mrp,
        ptr: item.ptr,
        ptc: item.ptc,
        updated_at: nowIso,
      }));
      const { data } = await supabase.from("medicines").insert(rows).select("*");
      if (data) {
        const refreshed = await supabase
          .from("medicines")
          .select("*")
          .eq("pharmacy_id", profile.id)
          .order("brand_name", { ascending: true });
        if (refreshed.data) {
          setMedicines(
            refreshed.data.map((r) => mapDbMedicine(r as Record<string, unknown>))
          );
        }
      }
      await supabase
        .from("pharmacies")
        .update({ last_stock_updated_at: nowIso })
        .eq("id", profile.id);
    }

    await recordAudit(
      profile.id,
      "csv_upload",
      `${sourceLabel}: imported & published ${items.length} SKU records`,
      items.length,
      `${profile.pharmacistName} (${profile.pharmacistUppcReg})`
    );
  };

  const markStockVerifiedNow = async () => {
    const nowIso = new Date().toISOString();
    setProfile((prev) => ({ ...prev, lastStockUpdatedAt: nowIso }));
    setNowMs(Date.now());

    const supabase = getSupabaseClient();
    if (supabase && UUID_RE.test(profile.id)) {
      await supabase
        .from("pharmacies")
        .update({ last_stock_updated_at: nowIso })
        .eq("id", profile.id);
    }

    await recordAudit(
      profile.id,
      "verification_check",
      "Confirmed weekly stock & pricing accuracy (7-day compliance clock reset)",
      medicines.length,
      `${profile.pharmacistName} (${profile.pharmacistUppcReg})`
    );
  };

  const resetDemoData = () => {
    setProfile(INITIAL_PHARMACY_PROFILE);
    setMedicines(INITIAL_MEDICINES);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setStoreMode(INITIAL_PHARMACY_PROFILE.storeType);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <PharmacyContext.Provider
      value={{
        profile,
        medicines,
        auditLogs,
        storeMode,
        setStoreMode,
        lang,
        setLang,
        isSupabaseConnected: isSupabaseConfigured && syncStatus === "live",
        syncStatus,
        compliance,
        updateProfile,
        addOrUpdateMedicine,
        deleteMedicine,
        bulkImportMedicines,
        markStockVerifiedNow,
        resetDemoData,
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
}

export function usePharmacy() {
  const ctx = useContext(PharmacyContext);
  if (!ctx) {
    throw new Error("usePharmacy must be used within PharmacyProvider");
  }
  return ctx;
}
