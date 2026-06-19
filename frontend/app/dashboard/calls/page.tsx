"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Play, Download, Clock, Phone, Mic, User } from "lucide-react";

const recordings = [
  { id: "R-001", customer: "Mike Johnson", agent: "Sales", duration: "4:32", date: "Today 2:15 PM", type: "Inbound", summary: "Customer called about AC repair quote. Qualified and scheduled for tomorrow." },
  { id: "R-002", customer: "Sarah Davis", agent: "CS", duration: "2:15", date: "Today 11:30 AM", type: "Inbound", summary: "Rescheduled plumbing appointment from Friday to next Monday." },
  { id: "R-003", customer: "Tom Wilson", agent: "Sales", duration: "6:48", date: "Yesterday 4:00 PM", type: "Outbound", summary: "Follow-up call on electrical estimate. Customer agreed to proceed." },
  { id: "R-004", customer: "Lisa Brown", agent: "CS", duration: "1:52", date: "Yesterday 10:20 AM", type: "Inbound", summary: "General inquiry about HVAC maintenance plans." },
  { id: "R-005", customer: "Rob Turner", agent: "Sales", duration: "8:12", date: "2 days ago", type: "Outbound", summary: "Cold call follow-up on roofing inspection. Left voicemail." },
  { id: "R-006", customer: "Amy Clark", agent: "CS", duration: "3:05", date: "2 days ago", type: "Inbound", summary: "Customer called to confirm appointment for tomorrow morning." },
];

export default function CallsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Call Recordings & Transcripts</h1>
          <p className="text-muted-foreground mt-1">Review AI agent conversations with customers</p>
        </div>
        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-4 font-medium">Call</th>
                <th className="p-4 font-medium">Agent</th>
                <th className="p-4 font-medium">Duration</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">AI Summary</th>
                <th className="p-4 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {recordings.map((rec) => (
                <tr key={rec.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">{rec.customer.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{rec.customer}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant="secondary" className="text-xs">{rec.agent}</Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="text-xs">{rec.duration}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={rec.type === "Inbound" ? "default" : "warning"} className="text-xs">{rec.type}</Badge>
                  </td>
                  <td className="p-4 text-xs text-muted-foreground">{rec.date}</td>
                  <td className="p-4 text-xs text-muted-foreground max-w-[250px] truncate">{rec.summary}</td>
                  <td className="p-4">
                    <Button variant="ghost" size="icon">
                      <Play className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}