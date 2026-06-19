"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Phone, Mail, MapPin, Calendar, MoreHorizontal } from "lucide-react";

const customers = [
  { id: "C-001", name: "Mike Johnson", phone: "(555) 111-2233", email: "mike@email.com", address: "123 Oak St", jobs: 5, lastJob: "2 days ago", totalSpent: 4800, status: "Active" },
  { id: "C-002", name: "Sarah Davis", phone: "(555) 222-3344", email: "sarah@email.com", address: "456 Elm Ave", jobs: 3, lastJob: "1 week ago", totalSpent: 2100, status: "Active" },
  { id: "C-003", name: "Tom Wilson", phone: "(555) 333-4455", email: "tom@email.com", address: "789 Pine Rd", jobs: 8, lastJob: "3 days ago", totalSpent: 12500, status: "VIP" },
  { id: "C-004", name: "Lisa Brown", phone: "(555) 444-5566", email: "lisa@email.com", address: "321 Maple Dr", jobs: 2, lastJob: "2 weeks ago", totalSpent: 3200, status: "Active" },
  { id: "C-005", name: "Rob Turner", phone: "(555) 555-6677", email: "rob@email.com", address: "654 Cedar Ln", jobs: 1, lastJob: "1 month ago", totalSpent: 1800, status: "Inactive" },
  { id: "C-006", name: "Amy Clark", phone: "(555) 666-7788", email: "amy@email.com", address: "987 Birch St", jobs: 12, lastJob: "1 day ago", totalSpent: 22400, status: "VIP" },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground mt-1">Manage your customer relationships</p>
        </div>
        <Button>+ Add Customer</Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((customer) => (
          <Card key={customer.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {customer.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{customer.name}</p>
                  <Badge variant={customer.status === "VIP" ? "default" : customer.status === "Active" ? "success" : "secondary"} className="text-[10px]">{customer.status}</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />
                  <span className="text-xs">{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" />
                  <span className="text-xs">{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-xs">{customer.address}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t text-xs text-muted-foreground">
                <span>{customer.jobs} jobs</span>
                <span>${customer.totalSpent.toLocaleString()} total</span>
                <span>{customer.lastJob}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}