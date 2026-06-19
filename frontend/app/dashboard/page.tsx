"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  DollarSign,
  TrendingUp,
  Users,
  Phone,
  CalendarCheck,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Clock,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Mock data
const revenueData = [
  { name: "Jan", revenue: 28500 },
  { name: "Feb", revenue: 32000 },
  { name: "Mar", revenue: 29800 },
  { name: "Apr", revenue: 35200 },
  { name: "May", revenue: 38500 },
  { name: "Jun", revenue: 42300 },
];

const leadSourceData = [
  { name: "Google Ads", value: 45 },
  { name: "Facebook", value: 25 },
  { name: "Referral", value: 18 },
  { name: "Website", value: 12 },
];

const recentJobs = [
  { id: "J-1001", customer: "Mike Johnson", service: "AC Repair", status: "InProgress", time: "2:00 PM", amount: "$350" },
  { id: "J-1002", customer: "Sarah Davis", service: "Plumbing", status: "Scheduled", time: "4:30 PM", amount: "$520" },
  { id: "J-1003", customer: "Tom Wilson", service: "Electrical", status: "Completed", time: "11:00 AM", amount: "$280" },
  { id: "J-1004", customer: "Lisa Brown", service: "HVAC Install", status: "Scheduled", time: "9:00 AM", amount: "$2,400" },
  { id: "J-1005", customer: "Rob Turner", service: "Roofing", status: "Completed", time: "Yesterday", amount: "$1,800" },
];

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"];

const kpis = [
  {
    title: "Monthly Revenue",
    value: "$42,300",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Active Jobs",
    value: "18",
    change: "+3",
    trend: "up",
    icon: CalendarCheck,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Leads This Week",
    value: "47",
    change: "-5.2%",
    trend: "down",
    icon: TrendingUp,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    title: "Booking Rate",
    value: "68%",
    change: "+8.1%",
    trend: "up",
    icon: Phone,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Active Customers",
    value: "142",
    change: "+23",
    trend: "up",
    icon: Users,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    title: "CSAT Score",
    value: "4.8",
    change: "+0.3",
    trend: "up",
    icon: Star,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your business performance and AI agent activity
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className={`p-2 rounded-lg ${kpi.bg}`}>
                  <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
                </div>
                <Badge
                  variant={kpi.trend === "up" ? "success" : "destructive"}
                  className="text-xs"
                >
                  {kpi.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-0.5" />
                  )}
                  {kpi.change}
                </Badge>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{kpi.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    fill="url(#revenueGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Lead Sources Pie */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Lead Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leadSourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {leadSourceData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => (
                      <span style={{ color: "hsl(var(--foreground))", fontSize: "12px" }}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Activity + Recent Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Agents Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "CEO Agent", status: "Active", progress: 100 },
              { name: "Marketing Agent", status: "Active", progress: 88 },
              { name: "Sales Agent", status: "On Call", progress: 65 },
              { name: "CS Agent", status: "Active", progress: 92 },
              { name: "Ops Agent", status: "Active", progress: 78 },
              { name: "Reputation Agent", status: "Idle", progress: 0 },
              { name: "Finance Agent", status: "Active", progress: 100 },
            ].map((agent) => (
              <div key={agent.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span>{agent.name}</span>
                  <Badge
                    variant={
                      agent.status === "Active"
                        ? "success"
                        : agent.status === "On Call"
                        ? "warning"
                        : "secondary"
                    }
                    className="text-xs"
                  >
                    {agent.status}
                  </Badge>
                </div>
                {agent.progress > 0 && (
                  <Progress value={agent.progress} className="h-1.5" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Jobs */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-3 font-medium">Job ID</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Service</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Time</th>
                    <th className="pb-3 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map((job) => (
                    <tr key={job.id} className="border-b last:border-0">
                      <td className="py-3 font-mono text-xs">{job.id}</td>
                      <td className="py-3">{job.customer}</td>
                      <td className="py-3">{job.service}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            job.status === "Completed"
                              ? "success"
                              : job.status === "InProgress"
                              ? "warning"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {job.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">{job.time}</td>
                      <td className="py-3 text-right font-medium">{job.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}