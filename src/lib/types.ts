export type StoreMode = "retail" | "hospital";
export type Language = "en" | "hi";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";
export type DrugSchedule = "OTC" | "H" | "H1" | "X";

export interface PharmacyProfile {
  id: string;
  slug: string;
  storeName: string;
  storeNameHi: string;
  storeType: StoreMode;
  hospitalName: string;
  licenseForm20: string;
  licenseForm21: string;
  licenseValidUpto: string;
  licenseHolderName: string;
  addressLine: string;
  addressLineHi: string;
  district: string;
  state: string;
  pincode: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  operatingHours: string;
  pharmacistName: string;
  pharmacistQualification: string;
  pharmacistUppcReg: string;
  pharmacistPhotoUrl: string;
  lastStockUpdatedAt: string; // ISO string
}

export interface MedicineItem {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  category: string;
  dosageForm: string;
  packSize: string;
  schedule: DrugSchedule;
  batchNumber: string;
  expiryDate: string; // e.g., "09/2028"
  stockQty: number;
  stockStatus: StockStatus;
  mrp: number; // Maximum Retail Price (INR)
  ptr: number; // Price to Retailer / Procurement Price (INR)
  ptc: number; // Price to Consumer / Selling Price (INR)
  updatedAt: string;
}

export interface ComplianceAuditLog {
  id: string;
  actionType: "csv_upload" | "manual_update" | "profile_update" | "verification_check";
  summary: string;
  itemsCount: number;
  performedBy: string;
  createdAt: string;
}
