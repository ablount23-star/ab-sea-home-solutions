"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp, Filter, Search, Phone, Mail, Globe, MoreHorizontal } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const leads = [
  { id: "L-001", name: "John Smith", phone: "(555) 123-4567", email: "john@email.com", source: "Google Ads", status: "New", created: "2 hours ago", summary: "Looking for AC repair, urgent" },
  { id: "L-002", name: "Emily Davis", phone: "(555) 234-5678", email: "emily@email.com", source: "Facebook", status: "Qualified", created: "5 hours ago", summary: "Needs plumbing for bathroom remodel" },
  { id: "L-003", name: "Robert Taylor", phone: "(555) 345-6789", email: "robert@email.com", source: "Referral", status: "Booked", created: "Yesterday", summary: "Electrical panel upgrade" },
  { id: "L-004", name: "Amanda White", phone: "(555) 456-7890", email: "amanda@email.com", source: "Website", status: "New", created: "Yesterday", summary: "Roof inspection after storm" },
  { id: "L-005", name: "Chris Martin", phone: "(555) 567-8901", email: "chris@email.com", source: "Google Ads", status: "Unqualified", created: "2 days ago", summary: "Budget too low for scope" },
  { id: "L-006", name: "Jessica Lee", phone: "(555) 678-9012", email: "jessica@email.com", source: "Facebook", status: "Qualified", created: "2 days ago", summary: "HVAC maintenance plan" },
];

const funnelData = [
  { stage: "New", count: 24, value: 12000 },
  { stage: "Qualified", count: 16, value: 28000 },
  { stage: "Booked", count: 10, value: 35000 },
  { stage: "Completed", count: 8, value: 24000 },
];

export default function LeadsPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredLeads = leads.filter((lead) => {
    if (filter !== "All" && lead.status !== filter) return false;
    if (search && !lead.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground mt-1">Track and manage incoming leads</p>
        </div>
        <Button>Export Leads</Button>
      </div>

      {/* Funnel */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Lead Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="stage" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        {["All", "New", "Qualified", "Booked", "Unqualified"].map((f) => (
          <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
      </div>

      {/* Leads Table */}
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-4 font-medium">Lead</th>
                <th className="p-4 font-medium">Contact</th>
                <th className="p-4 font-medium">Source</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">AI Summary</th>
                <th className="p-4 font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="p-4 font-medium">{lead.name}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span className="text-xs">{lead.phone}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs">{lead.source}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={
                      lead.status === "New" ? "default" :
                      lead.status === "Qualified" ? "success" :
                      lead.status === "Booked" ? "warning" : "destructive"
                    } className="text-xs">{lead.status}</Badge>
                  </td>
                  <td className="p-4 text-xs text-muted-foreground max-w-[200px] truncate">{lead.summary}</td>
                  <td className="p-4 text-xs text-muted-foreground">{lead.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}