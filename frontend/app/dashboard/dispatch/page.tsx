"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CalendarDays, Clock, MapPin, User, Phone, Wrench } from "lucide-react";

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const technicians = [
  { id: "T-001", name: "James Wilson", skills: "HVAC, Electrical", rating: 4.9, jobs: 3, status: "Available", color: "bg-blue-500" },
  { id: "T-002", name: "Maria Garcia", skills: "Plumbing, HVAC", rating: 4.8, jobs: 2, status: "On Job", color: "bg-green-500" },
  { id: "T-003", name: "David Chen", skills: "Electrical, HVAC", rating: 4.7, jobs: 4, status: "Available", color: "bg-purple-500" },
  { id: "T-004", name: "Sarah Johnson", skills: "Plumbing, Roofing", rating: 4.9, jobs: 1, status: "Break", color: "bg-amber-500" },
  { id: "T-005", name: "Mike Brown", skills: "General Service", rating: 4.6, jobs: 0, status: "Available", color: "bg-teal-500" },
];

const scheduledJobs = [
  { id: "J-1001", customer: "Mike Johnson", address: "123 Oak St", service: "AC Repair", tech: "James Wilson", time: "9:00 AM", status: "InProgress" },
  { id: "J-1002", customer: "Sarah Davis", address: "456 Elm Ave", service: "Plumbing", tech: "Maria Garcia", time: "10:00 AM", status: "Scheduled" },
  { id: "J-1003", customer: "Tom Wilson", address: "789 Pine Rd", service: "Electrical", tech: "David Chen", time: "11:00 AM", status: "Scheduled" },
  { id: "J-1004", customer: "Lisa Brown", address: "321 Maple Dr", service: "HVAC Install", tech: "James Wilson", time: "2:00 PM", status: "Scheduled" },
  { id: "J-1005", customer: "Rob Turner", address: "654 Cedar Ln", service: "Roofing", tech: "Sarah Johnson", time: "1:00 PM", status: "Scheduled" },
];

export default function DispatchPage() {
  const [selectedDate] = useState("Today");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dispatch & Scheduling</h1>
          <p className="text-muted-foreground mt-1">Manage technicians and schedule jobs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <CalendarDays className="h-4 w-4 mr-2" />
            {selectedDate}
          </Button>
          <Button size="sm">+ Schedule Job</Button>
        </div>
      </div>

      {/* Technicians Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {technicians.map((tech) => (
          <Card key={tech.id} className="relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 ${tech.color}`} />
            <CardContent className="p-4 pt-5">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="text-xs">{tech.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{tech.name}</p>
                  <p className="text-xs text-muted-foreground">{tech.id}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wrench className="h-3.5 w-3.5" />
                  <span className="text-xs">{tech.skills}</span>
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant={tech.status === "Available" ? "success" : tech.status === "On Job" ? "warning" : "secondary"} className="text-xs">
                    {tech.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{tech.jobs} jobs</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Schedule Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Time</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Service</th>
                  <th className="pb-3 font-medium">Address</th>
                  <th className="pb-3 font-medium">Technician</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {scheduledJobs.map((job) => (
                  <tr key={job.id} className="border-b last:border-0 hover:bg-muted/50 cursor-pointer">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="font-mono text-xs">{job.time}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <User className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>{job.customer}</span>
                      </div>
                    </td>
                    <td className="py-3">{job.service}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="text-xs">{job.address}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-[10px]">{job.tech.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs">{job.tech}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <Badge variant={job.status === "InProgress" ? "warning" : "secondary"} className="text-xs">
                        {job.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}