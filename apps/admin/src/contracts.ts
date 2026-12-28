// Admin client contracts from Amicure V4 platform commit aa0804e.
export const healthCapabilities = [
  "operations",
  "verify",
  "knowledge.write",
  "knowledge.review",
  "knowledge.publish",
  "privacy",
  "rollout",
  "community.dispatch", "community.partners", "community.claims", "community.privacy", "community.rollout",
] as const;
export type HealthCapability = (typeof healthCapabilities)[number];
export const healthLocales = ["en", "hi", "bn", "ta", "te"] as const;

export const pilotNames = [
  "sos",
  "triage",
  "alerts",
  "passport",
  "visits",
  "donations",
  "labs",
  "insurance",
  "ayush",
  "corporate",
  "voice",
  "transport",
] as const;
export const partnerKinds = [
  "NGO",
  "DOCTOR",
  "AMBULANCE",
  "LAB",
  "INSURER",
] as const;

export interface CommunityRow {
  id: string;
  title: string;
  state: string;
  revision: number;
  zone?: string;
  detail?: string;
  createdAt?: string;
  owner?: string;
  orderId?: string;
  store?: string;
  origin?: string;
  actions?: string[];
}
export interface CommunityStatus {
  contract: string;
  mode: "disabled" | "local_simulation";
  permissions: string[];
}

export interface AdminIdentity {
  healthCapabilities?: HealthCapability[];
  id: string;
  email: string;
  name: string;
  role: "admin" | "super_admin";
  status: string;
  version: number;
}

export interface AdminCapabilityStatus {
  id: string;
  label: string;
  available: boolean;
  reason: string;
}
export interface AdminOverview {
  counts: {
    orders: number;
    activeOrders: number;
    delivered: number;
    pendingStores: number;
    refundDue: number;
    reviewRequests: number;
  };
  finance: { capturedPaise: number; refundedPaise: number; netPaise: number };
  series: { day: string; orders: number }[];
  capabilities: AdminCapabilityStatus[];
  generatedAt: string;
}
