"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BellRing,
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gift,
  MessageCircle,
  Receipt,
  Repeat,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePharmacy } from "@/context/pharmacy-context";
import { getSupabaseClient } from "@/lib/supabase";

const GROWTH_MODULES = [
  {
    icon: Receipt,
    tag: "Zero Manual CSV",
    title: "POS Billing + Auto-Synced UP FSDA Stock",
    description:
      "Every counter GST bill automatically deducts stock and refreshes your public UP FSDA website in real time—never worry about missing the 7-day compliance deadline again.",
    highlights: [
      "GST thermal & A4 invoicing with batch/expiry",
      "Real-time stock sync to public QR website",
      "Marg, Vyapar & Tally one-click migration",
    ],
  },
  {
    icon: MessageCircle,
    tag: "High Engagement",
    title: "WhatsApp Digital Bills & Store Notices",
    description:
      "Send paperless GST bills directly to the customer’s WhatsApp right after checkout, plus automated Day-6 FSDA reminders and 30/60/90-day near-expiry alerts to the owner.",
    highlights: [
      "Instant PDF receipt on customer WhatsApp",
      "Day-6 UP FSDA compliance alert to owner",
      "Near-expiry & low-stock daily digest",
    ],
  },
  {
    icon: ClipboardCheck,
    tag: "Schedule H Compliant",
    title: "WhatsApp Prescription Reserve & Pickup",
    description:
      "Patients can inquire or upload a doctor’s prescription on WhatsApp for registered pharmacist verification and fast counter pickup or local neighbourhood delivery.",
    highlights: [
      "Pharmacist verification before dispensing",
      "Compliant with Schedule H / H1 / X norms",
      "Instant 'Ready at Counter' WhatsApp ping",
    ],
  },
  {
    icon: Gift,
    tag: "Repeat Customers",
    title: "Customer Loyalty & Family Points System",
    description:
      "Reward regular families with phone-number-based points printed on every WhatsApp bill. Turn walk-in buyers into lifelong monthly customers.",
    highlights: [
      "No plastic cards — linked to mobile number",
      "Family health profile for chronic patients",
      "Redeemable points on OTC & wellness items",
    ],
  },
  {
    icon: Repeat,
    tag: "Recurring Revenue",
    title: "Smart Chronic Refill Automation",
    description:
      "Automatically remind BP, Diabetes, and Thyroid patients 3 days before their 30-day strip finishes—with one-tap 'Reply YES to Reserve' directly in WhatsApp.",
    highlights: [
      "Auto-tracks 15/30/60-day medication cycles",
      "25–40% higher repeat chronic retention",
      "Seasonal health camp & vaccine broadcasts",
    ],
  },
  {
    icon: BarChart3,
    tag: "Owner Insights",
    title: "PTR vs. PTC Margin & Multi-Branch Dashboard",
    description:
      "Track daily cash/UPI sales, hospital PTR-to-PTC margins, dead stock clearance, and manage multiple UP pharmacy branches from one unified dashboard.",
    highlights: [
      "Live daily sales, UPI & margin analytics",
      "Dead-stock & slow-moving SKU alerts",
      "Multi-store SaaS ready (1 login, N stores)",
    ],
  },
];

const COMPARISON_ROWS = [
  {
    feature: "UP FSDA Public Website (Licence, Pharmacist, Stock)",
    base: true,
    pro: true,
  },
  {
    feature: "Hospital PTR / PTC Transparency & Counter QR Standee",
    base: true,
    pro: true,
  },
  {
    feature: "Inspector Quick-Verify Certificate & Audit Log",
    base: true,
    pro: true,
  },
  {
    feature: "Weekly Stock Updates",
    base: "Manual CSV Upload",
    pro: "100% Auto-Synced via POS Billing",
  },
  {
    feature: "WhatsApp Digital GST Bills & Owner Alerts",
    base: false,
    pro: true,
  },
  {
    feature: "WhatsApp Prescription Reserve & Pickup Flow",
    base: false,
    pro: true,
  },
  {
    feature: "Customer Loyalty Points & Family Health Profiles",
    base: false,
    pro: true,
  },
  {
    feature: "Automated 30-Day Chronic Refill Reminders",
    base: false,
    pro: true,
  },
  {
    feature: "Multi-Branch Margin & Near-Expiry Analytics",
    base: false,
    pro: true,
  },
];

export default function MoreFeaturesPage() {
  const { profile } = usePharmacy();
  const [refillReplied, setRefillReplied] = useState(false);
  const [leadForm, setLeadForm] = useState({
    pharmacyName: "",
    city: "Lucknow",
    phone: "",
    storeCount: "1 Store",
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.pharmacyName.trim() || !leadForm.phone.trim()) return;
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.from("demo_leads").insert({
        pharmacy_name: leadForm.pharmacyName.trim(),
        phone: leadForm.phone.trim(),
        city: leadForm.city.trim(),
        store_count: leadForm.storeCount.trim(),
      });
    }
    setLeadSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-900 text-white border-b border-teal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <Badge className="bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 hover:bg-emerald-400/20 px-3 py-1 text-xs whitespace-normal h-auto">
              <Sparkles className="h-3.5 w-3.5 mr-1.5 shrink-0" />
              Pharmacy Growth OS • Optional Add-On Modules
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Turn Mandatory UP FSDA Compliance Into Your Pharmacy’s Growth Engine
            </h1>
            <p className="text-teal-100 text-base sm:text-lg leading-relaxed">
              Since every UP pharmacy must maintain weekly digital stock anyway, why stop at a static compliance site? Upgrade the exact same platform with{" "}
              <strong className="text-white">
                Auto-Synced POS Billing, WhatsApp Digital Bills, Loyalty Points & Chronic Refill Automation.
              </strong>
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#whatsapp-preview">
                <Button size="lg" className="bg-emerald-400 text-teal-950 hover:bg-emerald-300 font-bold">
                  <Zap className="h-4 w-4 mr-1.5" />
                  Try Interactive WhatsApp Previews
                </Button>
              </a>
              <Link href="/">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-teal-500 bg-teal-900/50 text-white hover:bg-teal-800"
                >
                  <Store className="h-4 w-4 mr-1.5" />
                  Back to Live Compliance Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Interactive WhatsApp & Automation Simulator */}
        <section id="whatsapp-preview" className="space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="outline" className="border-emerald-300 bg-emerald-50 text-emerald-800">
              Interactive Concept Preview
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              See WhatsApp Billing, Refills & Owner Alerts in Action
            </h2>
            <p className="text-sm text-slate-600">
              Switch tabs below to preview what your customers and pharmacy owners receive automatically on WhatsApp.
            </p>
          </div>

          <Tabs defaultValue="bill" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 !h-auto gap-1 p-1.5 bg-slate-100">
              <TabsTrigger value="bill" className="py-2.5 text-xs sm:text-sm">
                <Receipt className="h-4 w-4 mr-1.5 text-teal-700" />
                1. Instant WhatsApp Bill
              </TabsTrigger>
              <TabsTrigger value="refill" className="py-2.5 text-xs sm:text-sm">
                <Repeat className="h-4 w-4 mr-1.5 text-teal-700" />
                2. Chronic Refill + Points
              </TabsTrigger>
              <TabsTrigger value="owner" className="py-2.5 text-xs sm:text-sm">
                <BellRing className="h-4 w-4 mr-1.5 text-teal-700" />
                3. Owner Day-6 FSDA Alert
              </TabsTrigger>
            </TabsList>

            {/* Preview 1: Digital WhatsApp Bill */}
            <TabsContent value="bill" className="mt-5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-3">
                  <Badge className="bg-teal-100 text-teal-900 hover:bg-teal-100">
                    POS Billing + WhatsApp
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900">
                    Paperless GST Bill + Auto Stock Deduction
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    The moment your staff prints or saves a bill, the medicine quantity automatically updates on your public UP FSDA portal, and the patient receives a clean digital invoice with their earned loyalty points.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      Saves thermal paper & builds verified patient phone list
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      Shows GST breakdown, batch no., expiry & doctor name
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      Auto-adds loyalty points to customer’s mobile number
                    </li>
                  </ul>
                </div>

                {/* WhatsApp Phone Mockup */}
                <div className="md:col-span-7">
                  <div className="rounded-2xl border-4 border-slate-800 bg-[#efeae2] overflow-hidden shadow-xl max-w-md mx-auto">
                    <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-emerald-400 text-teal-950 font-bold flex items-center justify-center text-sm">
                        AC
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate flex items-center gap-1">
                          {profile.storeName}
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                        </p>
                        <p className="text-[11px] text-emerald-100">Official Pharmacy Business Account</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3 text-xs">
                      <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-xs space-y-2 max-w-[92%]">
                        <div className="rounded-lg bg-slate-100 border border-slate-200 p-2.5 flex items-center gap-2.5">
                          <div className="h-9 w-9 rounded-md bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">
                              INV-2026-4821_ArogyaCare.pdf
                            </p>
                            <p className="text-[10px] text-slate-500">PDF • 1 page • GST Invoice</p>
                          </div>
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          Namaste <strong>Suresh Mishra ji</strong> 🙏
                          <br />
                          Thank you for visiting <strong>{profile.storeName}</strong>.
                        </p>
                        <div className="rounded-md bg-teal-50/70 p-2 font-mono text-[11px] text-slate-800 space-y-0.5">
                          <p>• Telma 40 (1 strip) — ₹215.00</p>
                          <p>• Glycomet-GP 2 (1 strip) — ₹138.00</p>
                          <p>• Dolo 650 (1 strip) — ₹30.00</p>
                          <p className="border-t border-teal-200 pt-1 font-bold">
                            Total Paid (UPI): ₹383.00 (Saved ₹49.25)
                          </p>
                        </div>
                        <div className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1.5 text-amber-950 font-medium flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-amber-600 shrink-0" />
                          Earned +38 Loyalty Points! Total Balance: 240 pts (₹240 value)
                        </div>
                        <p className="text-[10px] text-slate-400 text-right flex items-center justify-end gap-1">
                          10:42 AM <CheckCheck className="h-3.5 w-3.5 text-sky-500" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Preview 2: Automated Refill Reminder */}
            <TabsContent value="refill" className="mt-5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-3">
                  <Badge className="bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                    Chronic Care Automation
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900">
                    Never Lose a Monthly BP / Diabetes Patient
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    27 days after a chronic patient buys a 30-day strip, WhatsApp automatically sends a gentle refill nudge with their loyalty balance. One tap reserves the pack for quick counter pickup.
                  </p>
                  <Button
                    size="sm"
                    onClick={() => setRefillReplied((v) => !v)}
                    className="bg-teal-700 hover:bg-teal-800 text-white"
                  >
                    <Send className="h-3.5 w-3.5 mr-1.5" />
                    {refillReplied ? "Reset Simulation" : "Simulate Patient Replying 'YES'"}
                  </Button>
                </div>

                <div className="md:col-span-7">
                  <div className="rounded-2xl border-4 border-slate-800 bg-[#efeae2] overflow-hidden shadow-xl max-w-md mx-auto">
                    <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-emerald-400 text-teal-950 font-bold flex items-center justify-center text-sm">
                        AC
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Refill Care Bot • Arogya Care</p>
                        <p className="text-[11px] text-emerald-100">Automated Monthly Reminder</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-3 text-xs">
                      <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-xs space-y-2 max-w-[92%]">
                        <p className="text-slate-800 leading-relaxed">
                          Namaste <strong>Suresh ji</strong> 🩺
                          <br />
                          Your monthly <strong>Telma 40</strong> & <strong>Glycomet-GP 2</strong> pack will finish in <strong>3 days</strong>.
                        </p>
                        <p className="text-slate-700">
                          You have <strong>240 Loyalty Points</strong> ready to redeem! Reply <strong>YES</strong> and our pharmacist will keep your pack ready at Counter #1.
                        </p>
                        <p className="text-[10px] text-slate-400 text-right">09:00 AM</p>
                      </div>

                      {refillReplied && (
                        <>
                          <div className="bg-[#d9fdd3] rounded-xl rounded-tr-none p-2.5 shadow-xs ml-auto max-w-[65%] text-slate-900">
                            <p className="font-medium">YES, keep it ready for 6 PM pickup</p>
                            <p className="text-[10px] text-slate-500 text-right flex items-center justify-end gap-1">
                              09:04 AM <CheckCheck className="h-3.5 w-3.5 text-sky-500" />
                            </p>
                          </div>
                          <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-xs space-y-1 max-w-[90%] border-l-4 border-emerald-500">
                            <p className="font-semibold text-emerald-800">
                              ✅ Reserved for Pickup (Token #R-104)
                            </p>
                            <p className="text-slate-700">
                              Pharmacist Ankit Sharma (UPPC-78451) has verified your previous prescription. Show Token #R-104 at Counter #1 for zero-wait billing!
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Preview 3: Owner Alert */}
            <TabsContent value="owner" className="mt-5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-3">
                  <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                    Zero Penalty Protection
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900">
                    Automated Day-6 FSDA & Expiry Alerts
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Protect your drug licence from surprise Drug Inspector visits. The owner gets an automatic WhatsApp alert on Day 6 if stock hasn’t synced, along with near-expiry & low-stock items.
                  </p>
                </div>

                <div className="md:col-span-7">
                  <div className="rounded-2xl border-4 border-slate-800 bg-[#efeae2] overflow-hidden shadow-xl max-w-md mx-auto">
                    <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-amber-300 text-slate-950 font-bold flex items-center justify-center text-sm">
                        FS
                      </div>
                      <div>
                        <p className="text-sm font-semibold">FSDA Compliance Watchdog</p>
                        <p className="text-[11px] text-emerald-100">Owner Daily Digest</p>
                      </div>
                    </div>
                    <div className="p-4 text-xs">
                      <div className="bg-white rounded-xl rounded-tl-none p-3.5 shadow-xs space-y-2.5 max-w-[94%]">
                        <p className="font-bold text-amber-800 flex items-center gap-1.5">
                          ⚠️ UP FSDA Weekly Compliance Reminder (Day 6 of 7)
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                          Store: <strong>{profile.storeName}</strong>
                          <br />
                          Next mandatory stock refresh due in <strong>18 hours</strong>.
                        </p>
                        <div className="rounded-md bg-slate-50 border p-2 space-y-1 text-[11px]">
                          <p className="font-semibold text-slate-900">📉 Low Stock (Reorder Today):</p>
                          <p>• Azithral 500 (14 strips left)</p>
                          <p>• Allegra 120 mg (9 strips left)</p>
                          <p className="font-semibold text-red-700 pt-1">⏳ Expiring in 60 Days:</p>
                          <p>• Batch LN3041I — Lantus Pen (2 units)</p>
                        </div>
                        <p className="text-teal-800 font-semibold">
                          👉 Tap Admin Link to verify in 1 click.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* 6-Card Growth Suite Grid */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Everything Else We Can Build Into Your Pharmacy Platform
            </h2>
            <p className="text-sm text-slate-600">
              Modular add-ons designed specifically for Indian retail chemists and hospital-attached pharmacies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GROWTH_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Card
                  key={mod.title}
                  className="border-slate-200/90 hover:border-teal-300 hover:shadow-md transition-all flex flex-col"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="text-[11px] bg-emerald-50 text-emerald-800">
                        {mod.tag}
                      </Badge>
                    </div>
                    <CardTitle className="text-base font-bold text-slate-900">
                      {mod.title}
                    </CardTitle>
                    <CardDescription className="text-xs leading-relaxed pt-1">
                      {mod.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 mt-auto">
                    <ul className="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                      {mod.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Tier Comparison Table */}
        <section className="space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Compliance-Only vs. Full Pharmacy Growth OS
            </h2>
            <p className="text-sm text-slate-600">
              Start with instant UP FSDA compliance today, and activate Billing + WhatsApp + Loyalty whenever you’re ready.
            </p>
          </div>

          <Card className="overflow-hidden border-slate-200 max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left p-4 font-semibold text-slate-700">Capability</th>
                    <th className="text-center p-4 font-semibold text-slate-700 w-44">
                      UP FSDA Starter
                      <span className="block text-[11px] font-normal text-slate-500">
                        Live in this Demo
                      </span>
                    </th>
                    <th className="text-center p-4 font-bold text-teal-900 bg-teal-50/70 w-52">
                      Pharmacy Growth OS
                      <span className="block text-[11px] font-medium text-teal-700">
                        Custom Add-On Suite
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/60">
                      <td className="p-3.5 font-medium text-slate-800 text-xs sm:text-sm">
                        {row.feature}
                      </td>
                      <td className="p-3.5 text-center text-xs">
                        {row.base === true ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 mx-auto" />
                        ) : row.base === false ? (
                          <span className="text-slate-300 font-bold">—</span>
                        ) : (
                          <span className="text-slate-600 font-medium">{row.base}</span>
                        )}
                      </td>
                      <td className="p-3.5 text-center text-xs bg-teal-50/30">
                        {row.pro === true ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-700 mx-auto" />
                        ) : (
                          <span className="font-semibold text-teal-900">{row.pro}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* Demo / Custom Setup Inquiry CTA */}
        <section className="max-w-3xl mx-auto">
          <Card className="border-2 border-teal-200 bg-gradient-to-br from-white to-teal-50/50 shadow-sm">
            <CardHeader className="text-center">
              <Badge className="mx-auto bg-teal-700 text-white hover:bg-teal-700 mb-2">
                <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                Go Live in 24 Hours
              </Badge>
              <CardTitle className="text-xl sm:text-2xl">
                Want This Setup for Your Pharmacy or Hospital Chain?
              </CardTitle>
              <CardDescription>
                Book a live walkthrough for UP FSDA Compliance, POS Billing Sync, and WhatsApp Automation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {leadSubmitted ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-emerald-950 text-lg">
                    Demo Request Received for {leadForm.pharmacyName}!
                  </h3>
                  <p className="text-sm text-emerald-900">
                    Our team will reach out on <strong>{leadForm.phone}</strong> ({leadForm.city}, UP) with a tailored setup plan.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => setLeadSubmitted(false)}
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Pharmacy / Hospital Name *</Label>
                    <Input
                      required
                      value={leadForm.pharmacyName}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, pharmacyName: e.target.value })
                      }
                      placeholder="e.g. Verma Medical Store"
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">WhatsApp / Phone Number *</Label>
                    <Input
                      required
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">UP District / City</Label>
                    <Input
                      value={leadForm.city}
                      onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                      placeholder="Lucknow, Kanpur, Noida, Varanasi..."
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Number of Outlets</Label>
                    <Input
                      value={leadForm.storeCount}
                      onChange={(e) => setLeadForm({ ...leadForm, storeCount: e.target.value })}
                      placeholder="1 Store / 3 Branches / Hospital Pharmacy"
                      className="bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2 flex justify-center pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-teal-700 hover:bg-teal-800 text-white px-8"
                    >
                      Request Live Demo & Pricing
                      <ArrowRight className="h-4 w-4 ml-1.5" />
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
