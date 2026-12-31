import type { Pricing } from "@/lib/types";

/** Static outlet configuration — printed on receipts and shown in the sidebar. */
export const OUTLET = {
  name: "KROV",
  tagline: "Kitchen",
  address: "Fortune Plaza Shop No 2 - Food Street, Bahria Town Phase 7",
  phone: "03054755547",
  taxId: "TX-9938-21",
  register: "POS-02",
};

/**
 * Starting tax configuration. Admins change the live values on the Billing
 * screen; these only seed the data store the first time the app runs.
 */
export const DEFAULT_PRICING: Pricing = {
  /** GST is off until an admin turns it on. */
  taxEnabled: false,
  /** Percentages. GST differs by how the bill is settled. */
  taxRateCash: 8.5,
  taxRateCard: 5,
  serviceChargeRate: 5,
  /** Service charge only applies to dine-in orders. */
  serviceChargeAppliesTo: ["dine-in"],
  parcelFee: 3.5,
  /** Store-wide discount on every bill; the Super Admin changes it. */
  discountPercent: 0,
};

