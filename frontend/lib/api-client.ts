const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.text().catch(() => "Unknown error");
    throw new ApiError(
      `API Error ${response.status}: ${body}`,
      response.status
    );
  }
  return response.json() as Promise<T>;
}

function getAuthHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("servai_token");
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export const api = {
  // ─── Business ──────────────────────────────────────────────────
  async getBusiness(id: string) {
    const res = await fetch(`${API_BASE}/api/v1/businesses/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Agents ────────────────────────────────────────────────────
  async getAgents(businessId?: string) {
    const params = businessId ? `?business_id=${businessId}` : "";
    const res = await fetch(`${API_BASE}/api/v1/agents${params}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown[] }>(res);
  },

  async getAgent(id: string) {
    const res = await fetch(`${API_BASE}/api/v1/agents/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Leads ─────────────────────────────────────────────────────
  async getLeads(params?: { status?: string; source?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set("status", params.status);
    if (params?.source) searchParams.set("source", params.source);
    const query = searchParams.toString();
    const res = await fetch(`${API_BASE}/api/v1/leads${query ? `?${query}` : ""}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown[] }>(res);
  },

  async updateLeadStatus(id: string, status: string) {
    const res = await fetch(`${API_BASE}/api/v1/leads/${id}`, {
      method: "PATCH",
      headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Customers ────────────────────────────────────────────────
  async getCustomers(search?: string) {
    const params = search ? `?search=${encodeURIComponent(search)}` : "";
    const res = await fetch(`${API_BASE}/api/v1/customers${params}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown[] }>(res);
  },

  async getCustomer(id: string) {
    const res = await fetch(`${API_BASE}/api/v1/customers/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Jobs ──────────────────────────────────────────────────────
  async getJobs(params?: { status?: string; date?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set("status", params.status);
    if (params?.date) searchParams.set("date", params.date);
    const query = searchParams.toString();
    const res = await fetch(`${API_BASE}/api/v1/jobs${query ? `?${query}` : ""}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown[] }>(res);
  },

  async updateJobStatus(id: string, status: string) {
    const res = await fetch(`${API_BASE}/api/v1/jobs/${id}`, {
      method: "PATCH",
      headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Interactions ──────────────────────────────────────────────
  async getInteractions(customerId?: string) {
    const params = customerId ? `?customer_id=${customerId}` : "";
    const res = await fetch(`${API_BASE}/api/v1/interactions${params}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown[] }>(res);
  },

  // ─── Dashboard / Analytics ─────────────────────────────────────
  async getDashboardKpis(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/dashboard/kpis?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown }>(res);
  },

  async getRevenueData(businessId: string, period?: string) {
    const params = period ? `&period=${period}` : "";
    const res = await fetch(
      `${API_BASE}/api/v1/dashboard/revenue?business_id=${businessId}${params}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  async getLeadFunnel(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/dashboard/lead-funnel?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  // ─── Marketing ─────────────────────────────────────────────────
  async getCampaigns(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/marketing/campaigns?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  // ─── Notifications ─────────────────────────────────────────────
  async getNotifications(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/notifications?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  async markNotificationRead(id: string) {
    const res = await fetch(`${API_BASE}/api/v1/notifications/${id}/read`, {
      method: "POST",
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Auth ──────────────────────────────────────────────────────
  async login(email: string, password: string) {
    const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse<{ token: string; user: unknown }>(res);
  },

  async getProfile() {
    const res = await fetch(`${API_BASE}/api/v1/auth/me`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Subscription / Billing ────────────────────────────────────
  async getSubscription(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/billing/subscription?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown }>(res);
  },

  // ─── Satisfaction ──────────────────────────────────────────────
  async getSatisfactionMetrics(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/satisfaction/metrics?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  // ─── AI Recommendations ────────────────────────────────────────
  async getRecommendations(businessId: string) {
    const res = await fetch(
      `${API_BASE}/api/v1/recommendations?business_id=${businessId}`,
      { headers: getAuthHeaders() }
    );
    return handleResponse<{ data: unknown[] }>(res);
  },

  // ─── Natural Language Query ────────────────────────────────────
  async naturalLanguageQuery(businessId: string, query: string) {
    const res = await fetch(`${API_BASE}/api/v1/query/natural`, {
      method: "POST",
      headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ business_id: businessId, query }),
    });
    return handleResponse<{ data: unknown }>(res);
  },
};

export { ApiError };

// ─── WebSocket hook helper ────────────────────────────────────────
export function createWebSocket(token?: string): WebSocket | null {
  const wsBase = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws";
  const url = token ? `${wsBase}/chat?token=${token}` : `${wsBase}/chat`;
  try {
    return new WebSocket(url);
  } catch {
    console.warn("WebSocket connection failed");
    return null;
  }
}

export default api;