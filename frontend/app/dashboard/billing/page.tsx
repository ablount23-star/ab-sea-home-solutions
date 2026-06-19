"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CreditCard, Check, Star, Zap, Building2, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 299,
    description: "For small businesses getting started with AI",
    features: ["Core AI Agents (CEO, CS)", "Up to 500 calls/month", "Basic Analytics", "Email Support", "Single Location"],
    popular: false,
    icon: Star,
  },
  {
    name: "Growth",
    price: 799,
    description: "For growing businesses ready to scale",
    features: ["Full Agent Suite (7 agents)", "Up to 2,000 calls/month", "Advanced Analytics", "Priority Support", "Up to 3 Locations", "Custom Integrations"],
    popular: true,
    icon: Zap,
  },
  {
    name: "Scale",
    price: 1999,
    description: "For multi-location enterprises",
    features: ["Full Agent Suite + Custom Agents", "Unlimited calls", "Enterprise Analytics & BI", "Dedicated Account Manager", "Unlimited Locations", "White-Label Option", "SLA Guarantee"],
    popular: false,
    icon: Building2,
  },
];

const currentPlan = {
  name: "Growth",
  status: "active",
  nextBilling: "July 15, 2026",
  usage: {
    calls: 847,
    callsLimit: 2000,
    sms: 1230,
    smsLimit: 5000,
  },
};

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
        <p className="text-muted-foreground mt-1">Manage your plan and billing information</p>
      </div>

      {/* Current Plan */}
      <Card className="border-primary/30">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold">{currentPlan.name} Plan</h2>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Next billing: {currentPlan.nextBilling}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">$799<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
            </div>
          </div>

          {/* Usage */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span>AI Calls</span>
                <span className="text-muted-foreground">{currentPlan.usage.calls} / {currentPlan.usage.callsLimit}</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(currentPlan.usage.calls / currentPlan.usage.callsLimit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span>SMS Messages</span>
                <span className="text-muted-foreground">{currentPlan.usage.sms} / {currentPlan.usage.smsLimit}</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(currentPlan.usage.sms / currentPlan.usage.smsLimit) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <Button variant="outline" size="sm">View Invoice History</Button>
            <Button variant="outline" size="sm">Update Payment Method</Button>
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.name} className={`relative ${plan.popular ? "border-primary ring-1 ring-primary" : ""}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <plan.icon className={`h-5 w-5 ${plan.popular ? "text-primary" : "text-muted-foreground"}`} />
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                </div>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-3">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.name === currentPlan.name ? "Current Plan" : `Upgrade to ${plan.name}`}
                  {plan.name !== currentPlan.name && <ArrowRight className="h-4 w-4 ml-2" />}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <CreditCard className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">Payment Method</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-muted">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium">Visa ending in 4242</p>
                <p className="text-xs text-muted-foreground">Expires 12/2027</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}