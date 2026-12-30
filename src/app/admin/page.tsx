"use client";

import React, { useEffect, useRef, useState } from "react";
import Papa from "papaparse";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  History,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { DrugSchedule, MedicineItem, StockStatus, StoreMode } from "@/lib/types";

const SAMPLE_CSV = `brand_name,generic_name,manufacturer,category,dosage_form,pack_size,schedule,batch_number,expiry_date,stock_qty,mrp,ptr,ptc
Calpol 650 Tablet,Paracetamol 650 mg,GlaxoSmithKline (GSK),Fever & Pain,Tablet,Strip of 15,OTC,CP6520A,09/2028,120,30.90,21.50,27.00
Telmikind 40 Tablet,Telmisartan 40 mg,Mankind Pharma,Cardiac & BP,Tablet,Strip of 10,H,TM4018M,11/2028,85,48.50,33.20,42.00
Omez 20 Capsule,Omeprazole 20 mg,Dr. Reddy's Laboratories,Gastro & Acidity,Capsule,Strip of 20,H,OM2091R,07/2028,140,62.00,44.10,55.00
Clavam 625 Tablet,Amoxicillin 500 mg + Clavulanic Acid 125 mg,Alkem Laboratories,Antibiotics,Tablet,Strip of 10,H1,CL6254K,05/2028,12,201.00,142.00,178.00`;

export default function AdminDashboardPage() {
  const {
    profile,
    medicines,
    auditLogs,
    compliance,
    isSupabaseConnected,
    updateProfile,
    addOrUpdateMedicine,
    deleteMedicine,
    bulkImportMedicines,
    markStockVerifiedNow,
    resetDemoData,
  } = usePharmacy();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [parsedPreview, setParsedPreview] = useState<MedicineItem[]>([]);
  const [csvFileName, setCsvFileName] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string>("");

  // New medicine form state
  const [newMed, setNewMed] = useState({
    brandName: "",
    genericName: "",
    manufacturer: "",
    category: "Fever & Pain",
    dosageForm: "Tablet",
    packSize: "Strip of 10",
    schedule: "OTC" as DrugSchedule,
    batchNumber: "B2026X",
    expiryDate: "12/2028",
    stockQty: 50,
    mrp: 100,
    ptr: 70,
    ptc: 88,
  });

  // Profile form state
  const [profileForm, setProfileForm] = useState(profile);

  useEffect(() => {
    setProfileForm(profile);
  }, [profile]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_CSV], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "up-fsda-sample-stock-marg-vyapar.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvFile = (file: File) => {
    setCsvFileName(file.name);
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const mapped: MedicineItem[] = results.data
          .filter((row) => row.brand_name && row.generic_name)
          .map((row, idx) => {
            const qty = Math.max(0, Number(row.stock_qty) || 0);
            const status: StockStatus =
              qty === 0 ? "out_of_stock" : qty <= 15 ? "low_stock" : "in_stock";
            const rawSchedule = (row.schedule || "OTC").toUpperCase();
            const schedule: DrugSchedule =
              rawSchedule === "H" || rawSchedule === "H1" || rawSchedule === "X"
                ? rawSchedule
                : "OTC";
            return {
              id: `csv-${Date.now()}-${idx}`,
              brandName: row.brand_name.trim(),
              genericName: row.generic_name.trim(),
              manufacturer: (row.manufacturer || "Standard Pharma").trim(),
              category: (row.category || "General").trim(),
              dosageForm: (row.dosage_form || "Tablet").trim(),
              packSize: (row.pack_size || "Strip of 10").trim(),
              schedule,
              batchNumber: (row.batch_number || "BATCH01").trim(),
              expiryDate: (row.expiry_date || "12/2028").trim(),
              stockQty: qty,
              stockStatus: status,
              mrp: Number(row.mrp) || 0,
              ptr: Number(row.ptr) || 0,
              ptc: Number(row.ptc) || Number(row.mrp) || 0,
              updatedAt: new Date().toISOString(),
            };
          });
        setParsedPreview(mapped);
      },
    });
  };

  const handleLoadDemoSampleIntoPreview = () => {
    const file = new File([SAMPLE_CSV], "marg-erp-weekly-export.csv", { type: "text/csv" });
    handleCsvFile(file);
  };

  const handlePublishCsv = () => {
    if (parsedPreview.length === 0) return;
    bulkImportMedicines(parsedPreview, `CSV Upload (${csvFileName || "Weekly Stock"})`);
    showToast(`Published ${parsedPreview.length} medicines to Public Portal & reset 7-day FSDA timer!`);
    setParsedPreview([]);
    setCsvFileName("");
  };

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMed.brandName.trim() || !newMed.genericName.trim()) return;
    const status: StockStatus =
      newMed.stockQty === 0 ? "out_of_stock" : newMed.stockQty <= 15 ? "low_stock" : "in_stock";
    addOrUpdateMedicine({
      id: `med-${Date.now()}`,
      ...newMed,
      stockStatus: status,
      updatedAt: new Date().toISOString(),
    });
    setNewMed((prev) => ({ ...prev, brandName: "", genericName: "", manufacturer: "" }));
    showToast(`Added "${newMed.brandName}" to the public stock list.`);
  };

  const handleCycleStatus = (med: MedicineItem) => {
    const nextStatus: StockStatus =
      med.stockStatus === "in_stock"
        ? "low_stock"
        : med.stockStatus === "low_stock"
        ? "out_of_stock"
        : "in_stock";
    const nextQty =
      nextStatus === "out_of_stock" ? 0 : nextStatus === "low_stock" ? 10 : Math.max(40, med.stockQty);
    addOrUpdateMedicine({ ...med, stockStatus: nextStatus, stockQty: nextQty });
    showToast(`Updated ${med.brandName} status to ${nextStatus.replace("_", " ")}.`);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
    showToast("Saved pharmacy licence & pharmacist profile changes.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge className="bg-teal-900 text-white hover:bg-teal-900">
              Private Pharmacy Admin
            </Badge>
            <Badge variant="outline" className="font-mono text-xs border-slate-300">
              <Database className="h-3 w-3 mr-1 text-teal-700" />
              {isSupabaseConnected ? "Supabase Auth & Postgres Live" : "Interactive Demo Mode"}
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Compliance & Stock Control Center
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Upload weekly stock from Marg/Vyapar/Tally CSV, manage PTR/PTC pricing, and keep your UP FSDA 7-day compliance clock green.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetDemoData();
              setProfileForm(profile);
              showToast("Demo dataset restored to initial state.");
            }}
          >
            <RotateCcw className="h-4 w-4 mr-1.5" />
            Reset Demo
          </Button>
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => {
              markStockVerifiedNow();
              showToast("Weekly stock verified! 7-day UP FSDA compliance clock reset.");
            }}
          >
            <RefreshCw className="h-4 w-4 mr-1.5" />
            Verify Stock Today
          </Button>
        </div>
      </div>

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          {toastMessage}
        </div>
      )}

      {/* 7-Day Compliance Countdown Banner */}
      <Card
        className={`border-2 ${
          compliance.level === "compliant"
            ? "border-emerald-200 bg-gradient-to-r from-emerald-50/80 to-teal-50/60"
            : compliance.level === "warning"
            ? "border-amber-300 bg-amber-50/80"
            : "border-red-300 bg-red-50/80"
        }`}
      >
        <CardContent className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-11 w-11 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0 shadow-2xs">
              {compliance.level === "compliant" ? (
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              ) : (
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                UP FSDA Weekly Stock Refresh Countdown (Mandatory Every 7 Days)
              </p>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                {compliance.level === "overdue"
                  ? "Action Required: Weekly Stock Update Overdue!"
                  : `${compliance.daysRemaining} Days, ${compliance.hoursRemaining} Hours remaining before next mandatory refresh`}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Last published:{" "}
                <strong>
                  {new Date(profile.lastStockUpdatedAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "Asia/Kolkata",
                  })}
                </strong>{" "}
                • Active Public SKUs: <strong>{medicines.length}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge className="bg-white text-slate-900 border border-slate-200 px-3 py-1.5 font-mono text-xs">
              <CalendarClock className="h-3.5 w-3.5 mr-1.5 text-teal-700" />
              Day {Math.min(7, compliance.daysSinceUpdate + 1)} of 7
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Main Admin Tabs */}
      <Tabs defaultValue="csv" className="space-y-5">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 !h-auto gap-1 p-1.5 bg-slate-100">
          <TabsTrigger value="csv" className="py-2 text-xs sm:text-sm">
            <FileSpreadsheet className="h-4 w-4 mr-1.5" />
            CSV / Excel Upload
          </TabsTrigger>
          <TabsTrigger value="inventory" className="py-2 text-xs sm:text-sm">
            <Plus className="h-4 w-4 mr-1.5" />
            Stock & PTR/PTC ({medicines.length})
          </TabsTrigger>
          <TabsTrigger value="profile" className="py-2 text-xs sm:text-sm">
            <ShieldCheck className="h-4 w-4 mr-1.5" />
            Licence & Pharmacist
          </TabsTrigger>
          <TabsTrigger value="audit" className="py-2 text-xs sm:text-sm">
            <History className="h-4 w-4 mr-1.5" />
            Audit Log ({auditLogs.length})
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: CSV UPLOAD */}
        <TabsContent value="csv" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Weekly Bulk Stock Upload (Marg / Vyapar / Tally CSV)</CardTitle>
              <CardDescription>
                Export your active medicine stock sheet as CSV and upload it here. All changes publish instantly to the public portal and record a timestamped Inspector Audit entry.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-xl border-2 border-dashed border-teal-300 bg-teal-50/40 hover:bg-teal-50/80 transition-colors p-8 text-center space-y-3"
              >
                <div className="h-12 w-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    Click to select a CSV file from your computer
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Columns: brand_name, generic_name, manufacturer, category, pack_size, schedule, batch_number, expiry_date, stock_qty, mrp, ptr, ptc
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleCsvFile(file);
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleDownloadSampleCsv}>
                  <Download className="h-4 w-4 mr-1.5" />
                  Download Sample CSV Template
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleLoadDemoSampleIntoPreview}
                  className="bg-teal-50 text-teal-900 hover:bg-teal-100"
                >
                  <FileSpreadsheet className="h-4 w-4 mr-1.5" />
                  Try Instant Demo CSV Import (4 New SKUs)
                </Button>
              </div>

              {parsedPreview.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      Previewing {parsedPreview.length} medicines from{" "}
                      <span className="font-mono text-teal-800">{csvFileName}</span>
                    </p>
                    <Button
                      className="bg-teal-700 hover:bg-teal-800 text-white"
                      onClick={handlePublishCsv}
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1.5" />
                      Publish {parsedPreview.length} SKUs to Public Portal
                    </Button>
                  </div>
                  <div className="rounded-lg border overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-slate-50">
                        <TableRow>
                          <TableHead>Brand & Generic</TableHead>
                          <TableHead>Manufacturer</TableHead>
                          <TableHead>Qty</TableHead>
                          <TableHead className="text-right">MRP</TableHead>
                          <TableHead className="text-right">PTR</TableHead>
                          <TableHead className="text-right">PTC</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {parsedPreview.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <p className="font-medium text-sm">{item.brandName}</p>
                              <p className="text-xs text-slate-500">{item.genericName}</p>
                            </TableCell>
                            <TableCell className="text-xs">{item.manufacturer}</TableCell>
                            <TableCell className="font-mono text-xs">{item.stockQty}</TableCell>
                            <TableCell className="text-right font-mono text-xs">
                              ₹{item.mrp.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs">
                              ₹{item.ptr.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs font-semibold">
                              ₹{item.ptc.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: MANUAL STOCK & PRICING */}
        <TabsContent value="inventory" className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Single Medicine to Public Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddMedicine} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Brand Name *</Label>
                  <Input
                    required
                    value={newMed.brandName}
                    onChange={(e) => setNewMed({ ...newMed, brandName: e.target.value })}
                    placeholder="e.g. Crocin Advance"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Generic / Salt *</Label>
                  <Input
                    required
                    value={newMed.genericName}
                    onChange={(e) => setNewMed({ ...newMed, genericName: e.target.value })}
                    placeholder="e.g. Paracetamol 500 mg"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Manufacturer</Label>
                  <Input
                    value={newMed.manufacturer}
                    onChange={(e) => setNewMed({ ...newMed, manufacturer: e.target.value })}
                    placeholder="e.g. GSK / Cipla"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Schedule</Label>
                  <Select
                    value={newMed.schedule}
                    onValueChange={(v) => setNewMed({ ...newMed, schedule: (v ?? "OTC") as DrugSchedule })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OTC">OTC</SelectItem>
                      <SelectItem value="H">Schedule H</SelectItem>
                      <SelectItem value="H1">Schedule H1</SelectItem>
                      <SelectItem value="X">Schedule X</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Stock Qty</Label>
                  <Input
                    type="number"
                    min={0}
                    value={newMed.stockQty}
                    onChange={(e) => setNewMed({ ...newMed, stockQty: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">MRP (₹)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    min={0}
                    value={newMed.mrp}
                    onChange={(e) => setNewMed({ ...newMed, mrp: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">PTR Procurement (₹)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    min={0}
                    value={newMed.ptr}
                    onChange={(e) => setNewMed({ ...newMed, ptr: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">PTC Consumer (₹)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    min={0}
                    value={newMed.ptc}
                    onChange={(e) => setNewMed({ ...newMed, ptc: Number(e.target.value) })}
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-1">
                  <Button type="submit" className="bg-teal-700 hover:bg-teal-800 text-white">
                    <Plus className="h-4 w-4 mr-1.5" />
                    Add & Publish Medicine
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Active Published Medicines ({medicines.length})</CardTitle>
              <CardDescription>Click a status badge to quickly toggle In Stock / Low Stock / Out of Stock.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead className="text-right">MRP</TableHead>
                    <TableHead className="text-right">PTR</TableHead>
                    <TableHead className="text-right">PTC</TableHead>
                    <TableHead>Status (Click to Toggle)</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {medicines.map((med) => (
                    <TableRow key={med.id}>
                      <TableCell>
                        <p className="font-medium text-sm">{med.brandName}</p>
                        <p className="text-xs text-slate-500">
                          {med.genericName} • {med.manufacturer}
                        </p>
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">₹{med.mrp.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-mono text-xs text-teal-800">₹{med.ptr.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-mono text-xs font-semibold">₹{med.ptc.toFixed(2)}</TableCell>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => handleCycleStatus(med)}
                          className={`rounded-full px-2.5 py-1 text-xs font-medium border cursor-pointer transition-opacity hover:opacity-80 ${
                            med.stockStatus === "in_stock"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : med.stockStatus === "low_stock"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          {med.stockStatus.replace("_", " ")} ({med.stockQty})
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-red-600 hover:bg-red-50"
                          onClick={() => {
                            deleteMedicine(med.id);
                            showToast(`Removed ${med.brandName}`);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: STORE & PHARMACIST PROFILE */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Store, Drug Licence & Pharmacist Profile</CardTitle>
              <CardDescription>
                Changes saved here update the Public Portal, Inspector Verify Certificate, and Printable Counter QR Standee immediately.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">Store Name (English)</Label>
                  <Input
                    value={profileForm.storeName}
                    onChange={(e) => setProfileForm({ ...profileForm, storeName: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Store Name (Hindi)</Label>
                  <Input
                    value={profileForm.storeNameHi}
                    onChange={(e) => setProfileForm({ ...profileForm, storeNameHi: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Default Pharmacy Type</Label>
                  <Select
                    value={profileForm.storeType}
                    onValueChange={(v) =>
                      setProfileForm({ ...profileForm, storeType: (v ?? "retail") as StoreMode })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retail">Standalone Retail Pharmacy</SelectItem>
                      <SelectItem value="hospital">Hospital-Attached Pharmacy (PTR/PTC)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Attached Hospital Name (if applicable)</Label>
                  <Input
                    value={profileForm.hospitalName}
                    onChange={(e) => setProfileForm({ ...profileForm, hospitalName: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Form 20 Drug Licence No.</Label>
                  <Input
                    value={profileForm.licenseForm20}
                    onChange={(e) => setProfileForm({ ...profileForm, licenseForm20: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Form 21 Drug Licence No.</Label>
                  <Input
                    value={profileForm.licenseForm21}
                    onChange={(e) => setProfileForm({ ...profileForm, licenseForm21: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Licence Holder Name</Label>
                  <Input
                    value={profileForm.licenseHolderName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, licenseHolderName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Licence Valid Upto</Label>
                  <Input
                    type="date"
                    value={profileForm.licenseValidUpto}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, licenseValidUpto: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Registered Pharmacist Name</Label>
                  <Input
                    value={profileForm.pharmacistName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, pharmacistName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">UPPC Registration Number</Label>
                  <Input
                    value={profileForm.pharmacistUppcReg}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, pharmacistUppcReg: e.target.value })
                    }
                  />
                </div>
                <div className="md:col-span-2 space-y-1.5">
                  <Label className="text-xs">Licensed Premises Address</Label>
                  <Input
                    value={profileForm.addressLine}
                    onChange={(e) => setProfileForm({ ...profileForm, addressLine: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2 flex justify-end pt-2">
                  <Button type="submit" className="bg-teal-700 hover:bg-teal-800 text-white">
                    <Save className="h-4 w-4 mr-1.5" />
                    Save Profile & Update Public Portal
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: AUDIT LOG */}
        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Immutable Compliance Audit Log</CardTitle>
              <CardDescription>
                Every weekly upload and verification event is automatically logged and displayed in the Inspector Verify view.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border bg-white p-3.5 text-sm"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase font-mono">
                        {log.actionType.replace("_", " ")}
                      </Badge>
                      <span className="font-semibold text-slate-900">{log.summary}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Performed by {log.performedBy} • {log.itemsCount} SKUs recorded
                    </p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 shrink-0">
                    {new Date(log.createdAt).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
