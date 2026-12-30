import { Language } from "./types";

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Top bar & Nav
    govtNoticeBadge: "UP FSDA Circular No. FSDA/OC/2026-27/3208 Compliant",
    navPublicPortal: "Public Portal",
    navQrStandee: "Counter QR Standee",
    navAdmin: "Admin Panel",
    navMoreFeatures: "Growth Suite",
    retailMode: "Retail Pharmacy",
    hospitalMode: "Hospital Pharmacy",
    inspectorVerify: "Inspector Verify",
    // Hero & Compliance Banner
    verifiedActive: "FSDA Verified & Active",
    lastUpdated: "Stock Last Updated",
    daysRemaining: "Next Mandatory Update Due In",
    days: "days",
    overdue: "Overdue — Update Required",
    compliantWeekly: "Weekly Stock Disclosure Compliant (≤ 7 Days)",
    nonEcommerceNotice:
      "Public Transparency & Stock Disclosure Portal (UP FSDA Mandate). Online sale of Schedule H/H1/X prescription medicines is NOT conducted on this portal. Valid doctor's prescription is mandatory at the billing counter.",
    // Store & Pharmacist Cards
    storeDetailsTitle: "Licensed Pharmacy & Drug Licence Details",
    licenseHolder: "Licence Holder",
    form20Label: "Form 20 (Retail Drug Licence)",
    form21Label: "Form 21 (Schedule C & C1)",
    validUpto: "Valid Upto",
    registeredPremises: "Licensed Premises Address",
    operatingHours: "Operating Hours",
    pharmacistTitle: "Appointed Registered Pharmacist",
    uppcRegLabel: "UPPC Registration No.",
    qualificationLabel: "Qualification",
    onDutyVerified: "Verified Pharmacist on Duty",
    hospitalAttachmentLabel: "Attached Hospital",
    // Inventory Section
    inventoryTitle: "Public Medicine Stock & Pricing Directory",
    inventorySubtitleRetail:
      "Live weekly-refreshed medicine availability for walk-in patients and FSDA Drug Inspectors.",
    inventorySubtitleHospital:
      "Hospital-attached pharmacy transparency view displaying Manufacturer, Brand/Generic Name, PTR (Procurement Price), and PTC (Consumer Price).",
    searchPlaceholder: "Search by brand name, generic salt, or manufacturer (e.g. Dolo, Paracetamol, Cipla)...",
    allCategories: "All Categories",
    allStatus: "All Stock Status",
    inStock: "In Stock",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    colMedicine: "Brand & Generic (Salt)",
    colManufacturer: "Manufacturer",
    colPackSchedule: "Pack & Schedule",
    colBatchExpiry: "Batch / Expiry",
    colMrp: "MRP",
    colPtr: "PTR (Procurement)",
    colPtc: "PTC (Consumer)",
    colSavings: "Patient Savings",
    colStatus: "Availability",
    showingResults: "Showing",
    ofMedicines: "medicines",
    noMedicinesFound: "No medicines matched your search or filter.",
    genericAltHint: "Tip: Search any salt (e.g. Paracetamol, Telmisartan, Metformin) to compare available brands.",
    // Inspector Modal
    inspectorTitle: "UP FSDA Inspector Quick-Verify Certificate",
    inspectorSubtitle: "Official transparency snapshot for District Drug Inspector verification",
    auditLogTitle: "Weekly Stock Update Audit Trail",
    printSnapshot: "Print Verification Snapshot",
    // QR Standee
    standeeTitle: "Printable Billing Counter QR Standee",
    standeeSubtitle: "Print in A4 or A5 and display prominently at the pharmacy billing counter as required by UP FSDA.",
    printPoster: "Print / Save as PDF",
    scanToVerify: "SCAN TO VERIFY LICENCE, PHARMACIST & WEEKLY MEDICINE STOCK",
  },
  hi: {
    // Top bar & Nav
    govtNoticeBadge: "उ.प्र. एफएसडीए परिपत्र सं. FSDA/OC/2026-27/3208 के अनुरूप",
    navPublicPortal: "पब्लिक पोर्टल",
    navQrStandee: "काउंटर QR पोस्टर",
    navAdmin: "एडमिन पैनल",
    navMoreFeatures: "ग्रोथ सूट (अतिरिक्त सुविधाएं)",
    retailMode: "रिटेल मेडिकल स्टोर",
    hospitalMode: "हॉस्पिटल फार्मेसी",
    inspectorVerify: "इंस्पेक्टर सत्यापन",
    // Hero & Compliance Banner
    verifiedActive: "FSDA सत्यापित एवं सक्रिय",
    lastUpdated: "स्टॉक अंतिम अपडेट",
    daysRemaining: "अगला अनिवार्य अपडेट शेष",
    days: "दिन",
    overdue: "अवधि समाप्त — तुरंत अपडेट करें",
    compliantWeekly: "साप्ताहिक स्टॉक घोषणा अनुपालन (≤ 7 दिन)",
    nonEcommerceNotice:
      "सार्वजनिक पारदर्शिता एवं स्टॉक सूचना पोर्टल (उ.प्र. FSDA आदेश)। इस वेबसाइट पर शेड्यूल H/H1/X दवाओं की ऑनलाइन बिक्री नहीं की जाती है। काउंटर पर डॉक्टर का वैध पर्चा अनिवार्य है।",
    // Store & Pharmacist Cards
    storeDetailsTitle: "लाइसेंस प्राप्त फार्मेसी एवं ड्रग लाइसेंस विवरण",
    licenseHolder: "लाइसेंस धारक",
    form20Label: "फॉर्म 20 (रिटेल ड्रग लाइसेंस)",
    form21Label: "फॉर्म 21 (शेड्यूल C एवं C1)",
    validUpto: "वैधता तिथि",
    registeredPremises: "लाइसेंस प्राप्त परिसर का पता",
    operatingHours: "खुलने का समय",
    pharmacistTitle: "नियुक्त पंजीकृत फार्मासिस्ट",
    uppcRegLabel: "UPPC पंजीकरण संख्या",
    qualificationLabel: "योग्यता",
    onDutyVerified: "सत्यापित फार्मासिस्ट ड्यूटी पर",
    hospitalAttachmentLabel: "संबद्ध अस्पताल",
    // Inventory Section
    inventoryTitle: "सार्वजनिक दवा स्टॉक एवं मूल्य सूची",
    inventorySubtitleRetail:
      "मरीजों और ड्रग इंस्पेक्टर के लिए साप्ताहिक अपडेट की गई दवा उपलब्धता सूची।",
    inventorySubtitleHospital:
      "अस्पताल संबद्ध फार्मेसी पारदर्शिता सूची: निर्माता, ब्रांड/जेनेरिक नाम, PTR (खरीद मूल्य) एवं PTC (ग्राहक मूल्य) सहित।",
    searchPlaceholder: "दवा का ब्रांड, साल्ट (जेनेरिक) या कंपनी खोजें (जैसे Dolo, Paracetamol, Cipla)...",
    allCategories: "सभी श्रेणियां",
    allStatus: "सभी स्टॉक स्थिति",
    inStock: "उपलब्ध",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक समाप्त",
    colMedicine: "ब्रांड व जेनेरिक (साल्ट)",
    colManufacturer: "निर्माता कंपनी",
    colPackSchedule: "पैक व शेड्यूल",
    colBatchExpiry: "बैच / एक्सपायरी",
    colMrp: "MRP",
    colPtr: "PTR (खरीद मूल्य)",
    colPtc: "PTC (ग्राहक मूल्य)",
    colSavings: "ग्राहक बचत",
    colStatus: "उपलब्धता",
    showingResults: "दिखा रहे हैं",
    ofMedicines: "दवाइयां",
    noMedicinesFound: "आपकी खोज से मेल खाने वाली कोई दवा नहीं मिली।",
    genericAltHint: "सुझाव: समान साल्ट (जैसे Paracetamol, Telmisartan) खोजकर उपलब्ध विकल्प देखें।",
    // Inspector Modal
    inspectorTitle: "उ.प्र. FSDA इंस्पेक्टर त्वरित सत्यापन प्रमाणपत्र",
    inspectorSubtitle: "जिला औषधि निरीक्षक (Drug Inspector) सत्यापन हेतु पारदर्शिता सारांश",
    auditLogTitle: "साप्ताहिक स्टॉक अपडेट ऑडिट रिकॉर्ड",
    printSnapshot: "सत्यापन रिपोर्ट प्रिंट करें",
    // QR Standee
    standeeTitle: "प्रिंट करने योग्य बिलिंग काउंटर QR पोस्टर",
    standeeSubtitle: "A4 या A5 में प्रिंट करें और उ.प्र. FSDA नियमों के अनुसार बिलिंग काउंटर पर स्पष्ट रूप से लगाएं।",
    printPoster: "प्रिंट / PDF सेव करें",
    scanToVerify: "ड्रग लाइसेंस, फार्मासिस्ट और साप्ताहिक दवा स्टॉक देखने के लिए स्कैन करें",
  },
};

export function t(lang: Language, key: string): string {
  return translations[lang][key] ?? translations.en[key] ?? key;
}
