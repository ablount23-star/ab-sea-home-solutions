// ─── Agent Types ───────────────────────────────────────────────────
export type AgentType =
  | "CEO"
  | "Marketing"
  | "Sales"
  | "CS"
  | "Ops"
  | "Reputation"
  | "Finance";

export type AgentStatus = "Idle" | "Busy" | "Alert";

export interface Agent {
  id: string;
  business_id: string;
  type: AgentType;
  status: AgentStatus;
  configuration: Record<string, unknown>;
  created_at: string;
}

// ─── Business Types ────────────────────────────────────────────────
export interface Business {
  id: string;
  name: string;
  timezone: string;
  settings: Record<string, unknown>;
  created_at: string;
}

// ─── Customer Types ────────────────────────────────────────────────
export interface Customer {
  id: string;
  business_id: string;
  name: string;
  phone: string;
  email: string;
  address: Record<string, string>;
  created_at: string;
}

// ─── Lead Types ────────────────────────────────────────────────────
export type LeadStatus = "New" | "Qualified" | "Unqualified" | "Booked";
export type LeadSource = "Google Ads" | "Facebook" | "Website" | "Referral" | "Local Services" | "Other";

export interface Lead {
  id: string;
  customer_id: string;
  source: string;
  status: LeadStatus;
  ai_summary: string;
  created_at: string;
  customer?: Customer;
}

// ─── Job Types ────────────────────────────────────────────────────
export type JobStatus = "Scheduled" | "InProgress" | "Completed" | "Cancelled";

export interface Job {
  id: string;
  customer_id: string;
  agent_id: string | null;
  scheduled_at: string;
  status: JobStatus;
  service_type: string;
  price_estimate: number;
  created_at: string;
  customer?: Customer;
  agent?: Agent;
}

// ─── Interaction Types ─────────────────────────────────────────────
export type ChannelType = "SMS" | "Voice" | "Email";
export type DirectionType = "Inbound" | "Outbound";

export interface Interaction {
  id: string;
  customer_id: string;
  agent_id: string | null;
  channel: ChannelType;
  direction: DirectionType;
  content: Record<string, unknown>;
  created_at: string;
}

// ─── Chat / Agent Command Center Types ─────────────────────────────
export interface ChatMessage {
  id: string;
  role: "user" | "agent" | "system";
  agent_type?: AgentType;
  content: string;
  timestamp: string;
}

// ─── KPI / Dashboard Types ─────────────────────────────────────────
export interface DashboardKPI {
  title: string;
  value: string | number;
  change: number;
  changeType: "increase" | "decrease";
  icon: string;
}

export interface RevenueData {
  date: string;
  revenue: number;
  jobs: number;
}

export interface LeadFunnelData {
  stage: string;
  count: number;
  value: number;
}

// ─── Marketing Analytics Types ─────────────────────────────────────
export interface Campaign {
  id: string;
  name: string;
  platform: string;
  spend: number;
  impressions: number;
  clicks: number;
  leads: number;
  roas: number;
  status: "active" | "paused" | "ended";
}

// ─── Auth Types ────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "manager" | "technician";
  business_id: string;
}

// ─── Notification Types ────────────────────────────────────────────
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  read: boolean;
  created_at: string;
}

// ─── Subscription / Billing Types ──────────────────────────────────
export interface Subscription {
  plan: "starter" | "growth" | "scale";
  status: "active" | "past_due" | "canceled";
  price: number;
  billing_cycle: "monthly" | "annual";
  next_billing: string;
  features: string[];
}

// ─── Satisfaction Metrics ──────────────────────────────────────────
export interface SatisfactionMetric {
  category: string;
  score: number;
  change: number;
  responses: number;
}