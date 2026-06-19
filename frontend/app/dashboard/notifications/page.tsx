"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, AlertCircle, Info, AlertTriangle, CheckCircle, Clock } from "lucide-react";

const initialNotifications = [
  { id: "N-001", title: "New Lead Qualified", message: "Sarah Davis has been qualified by Sales Agent. Estimated value: $2,400.", type: "success", read: false, time: "5 min ago" },
  { id: "N-002", title: "Technician Available", message: "David Chen has completed his current job and is available for dispatch.", type: "info", read: false, time: "12 min ago" },
  { id: "N-003", title: "Budget Alert", message: "Google Ads campaign has reached 85% of monthly budget. Consider adjusting.", type: "warning", read: false, time: "1 hour ago" },
  { id: "N-004", title: "Job Completed", message: "AC Repair at Johnson residence completed. Invoice has been sent.", type: "success", read: true, time: "2 hours ago" },
  { id: "N-005", title: "Payment Received", message: "$350 payment received from Mike Johnson for AC Repair.", type: "success", read: true, time: "3 hours ago" },
  { id: "N-006", title: "Review Alert", message: "New 1-star review posted on Google. Immediate response recommended.", type: "error", read: true, time: "5 hours ago" },
  { id: "N-007", title: "System Update", message: "ServAI platform will undergo maintenance on Sunday 2 AM - 4 AM EST.", type: "info", read: true, time: "1 day ago" },
];

const typeConfig: Record<string, { icon: typeof CheckCircle; color: string; bg: string }> = {
  success: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
  info: { icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  warning: { icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" },
  error: { icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = filter === "unread" ? notifications.filter(n => !n.read) : notifications;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated on your business activity</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setFilter(filter === "all" ? "unread" : "all")}>
            {filter === "all" ? "Unread Only" : "All"}
          </Button>
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4 mr-2" />Mark All Read
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((notif) => {
          const config = typeConfig[notif.type];
          return (
            <Card key={notif.id} className={`transition-colors ${!notif.read ? "border-primary/30 bg-primary/[0.02]" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${config.bg} mt-0.5`}>
                    <config.icon className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-sm ${!notif.read ? "font-semibold" : "font-medium"}`}>{notif.title}</h3>
                      {!notif.read && <div className="h-2 w-2 rounded-full bg-primary" />}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{notif.message}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{notif.time}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}