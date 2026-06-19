"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, MousePointerClick, Eye, Users } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const campaignData = [
  { name: "Google Ads", spend: 2400, leads: 32, roas: 3.2, status: "active" },
  { name: "Facebook", spend: 1800, leads: 22, roas: 2.8, status: "active" },
  { name: "Local Services", spend: 1200, leads: 18, roas: 4.1, status: "active" },
  { name: "Instagram", spend: 900, leads: 8, roas: 1.5, status: "paused" },
  { name: "Email", spend: 400, leads: 12, roas: 5.2, status: "active" },
];

const performanceData = [
  { month: "Jan", spend: 5200, revenue: 18500 },
  { month: "Feb", spend: 5800, revenue: 21000 },
  { month: "Mar", spend: 4900, revenue: 19500 },
  { month: "Apr", spend: 6100, revenue: 22800 },
  { month: "May", spend: 6700, revenue: 24500 },
  { month: "Jun", spend: 7200, revenue: 28500 },
];

const metrics = [
  { label: "Total Spend", value: "$6,700", change: "+12%", icon: DollarSign, color: "text-red-500", bg: "bg-red-500/10" },
  { label: "Total Leads", value: "92", change: "+18%", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Avg. ROAS", value: "3.4x", change: "+0.6x", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Cost Per Lead", value: "$72.83", change: "-8%", icon: MousePointerClick, color: "text-purple-500", bg: "bg-purple-500/10" },
];

export default function MarketingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marketing Analytics</h1>
          <p className="text-muted-foreground mt-1">Track campaign performance and ROI</p>
        </div>
        <Button>Create Campaign</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${m.bg}`}>
                  <m.icon className={`h-4 w-4 ${m.color}`} />
                </div>
                <span className="text-xs font-medium text-green-500">{m.change}</span>
              </div>
              <p className="text-2xl font-bold">{m.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">Campaigns</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {campaignData.map((c) => (
                <div key={c.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>${c.spend} spend</span>
                      <span>{c.leads} leads</span>
                      <span>{c.roas}x ROAS</span>
                    </div>
                  </div>
                  <Badge variant={c.status === "active" ? "success" : "secondary"} className="text-xs">{c.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg">Spend vs Revenue</CardTitle></CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="spend" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}