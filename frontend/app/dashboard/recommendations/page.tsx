"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, TrendingUp, DollarSign, Users, AlertTriangle, ArrowRight } from "lucide-react";

const recommendations = [
  {
    type: "optimization",
    title: "Increase Google Ads Budget",
    description: "Your Google Ads campaign is generating leads at $35 CPL, well below the $50 target. Increasing budget by 20% could generate 15+ additional leads per week.",
    impact: "High",
    category: "Marketing",
    icon: TrendingUp,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    type: "revenue",
    title: "AC Maintenance Package Upsell",
    description: "12 customers who had AC repairs in the last 60 days are eligible for the annual maintenance package. Estimated revenue: $3,600.",
    impact: "Medium",
    category: "Revenue",
    icon: DollarSign,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    type: "operations",
    title: "Optimize Technician Routing",
    description: "Technician James Wilson has 45 minutes of windshield time between jobs. Rescheduling could save 3+ hours per week.",
    impact: "High",
    category: "Ops",
    icon: Users,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    type: "alert",
    title: "Review Response Needed",
    description: "3 new negative reviews need responses to maintain your 4.8-star average. Prompt responses improve customer retention by 15%.",
    impact: "Medium",
    category: "Reputation",
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    type: "optimization",
    title: "Off-Peak Scheduling Discount",
    description: "Wednesday afternoons have the lowest booking rate. A 10% discount could fill 8 additional time slots per week.",
    impact: "Low",
    category: "Sales",
    icon: Lightbulb,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
];

export default function RecommendationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Recommendations</h1>
        <p className="text-muted-foreground mt-1">Data-driven insights to grow your business</p>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${rec.bg}`}>
                  <rec.icon className={`h-5 w-5 ${rec.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold">{rec.title}</h3>
                    <Badge variant={rec.impact === "High" ? "destructive" : rec.impact === "Medium" ? "warning" : "secondary"} className="text-xs">{rec.impact} Impact</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <Badge variant="outline" className="text-xs">{rec.category}</Badge>
                    <Button variant="ghost" size="sm" className="text-xs gap-1">
                      Apply Recommendation <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}