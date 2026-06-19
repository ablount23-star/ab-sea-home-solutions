"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Settings, User, Bell, Shield, Link, Key, Globe, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your business settings and integrations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">Business Profile</CardTitle>
            </div>
            <CardDescription>Update your business information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Business Name</label>
                <Input defaultValue="Demo HVAC Services" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Timezone</label>
                <Input defaultValue="America/New_York" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Business Address</label>
              <Input defaultValue="123 Main Street, Suite 100, New York, NY 10001" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input defaultValue="(555) 000-1234" />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* Quick Settings */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Palette className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-lg">Appearance</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm">Dark Mode</span>
                <Badge variant="secondary">Enabled</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-lg">Notifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Email", "SMS", "In-App"].map((channel) => (
                <div key={channel} className="flex items-center justify-between">
                  <span className="text-sm">{channel}</span>
                  <Badge variant="success" className="text-xs">Enabled</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Integrations */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Link className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">Integrations</CardTitle>
          </div>
          <CardDescription>Connect your favorite tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "ServiceTitan", status: "Connected", type: "success" },
              { name: "QuickBooks", status: "Connected", type: "success" },
              { name: "Google Ads", status: "Connected", type: "success" },
              { name: "Facebook Ads", status: "Connect", type: "secondary" },
              { name: "Housecall Pro", status: "Connect", type: "secondary" },
              { name: "Stripe", status: "Connected", type: "success" },
              { name: "Slack", status: "Connect", type: "secondary" },
              { name: "Zapier", status: "Connect", type: "secondary" },
            ].map((integration) => (
              <div key={integration.name} className="flex items-center justify-between p-3 rounded-lg border">
                <span className="text-sm font-medium">{integration.name}</span>
                <Badge variant={integration.type as "success" | "secondary"} className="text-xs">{integration.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Key className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-lg">API Keys</CardTitle>
          </div>
          <CardDescription>Manage API access for custom integrations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <p className="text-sm font-medium">Production API Key</p>
              <p className="text-xs text-muted-foreground font-mono">sk_prod_••••••••••••••••</p>
            </div>
            <Button variant="outline" size="sm">Rotate</Button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div>
              <p className="text-sm font-medium">Webhook Secret</p>
              <p className="text-xs text-muted-foreground font-mono">whsec_••••••••••••••••</p>
            </div>
            <Button variant="outline" size="sm">Rotate</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}