"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Bot,
  Send,
  BarChart3,
  Phone,
  MessageSquare,
  Users,
  Truck,
  Star,
  Wallet,
  Brain,
  Activity,
  Clock,
} from "lucide-react";

const agentList = [
  { type: "CEO", icon: Brain, color: "text-purple-500", bg: "bg-purple-500/10", status: "Active", description: "Strategic oversight & reporting" },
  { type: "Marketing", icon: BarChart3, color: "text-blue-500", bg: "bg-blue-500/10", status: "Active", description: "Ad spend & lead generation" },
  { type: "Sales", icon: Phone, color: "text-green-500", bg: "bg-green-500/10", status: "On Call", description: "Lead qualification & closing" },
  { type: "CS", icon: MessageSquare, color: "text-cyan-500", bg: "bg-cyan-500/10", status: "Active", description: "Customer support & scheduling" },
  { type: "Ops", icon: Truck, color: "text-orange-500", bg: "bg-orange-500/10", status: "Active", description: "Dispatching & routing" },
  { type: "Reputation", icon: Star, color: "text-yellow-500", bg: "bg-yellow-500/10", status: "Idle", description: "Review management" },
  { type: "Finance", icon: Wallet, color: "text-red-500", bg: "bg-red-500/10", status: "Active", description: "Invoicing & payments" },
];

const sampleMessages = [
  { role: "agent", agent: "CEO", content: "Good morning! Revenue is up 12% this month. Marketing spend is within budget.", time: "2 min ago" },
  { role: "user", content: "Show me the lead conversion rate for this week", time: "1 min ago" },
  { role: "agent", agent: "Sales", content: "Current lead conversion rate is 68%, up 8% from last week. 12 new leads were qualified today.", time: "30 sec ago" },
  { role: "agent", agent: "CEO", content: "🔔 Alert: 3 jobs scheduled for tomorrow need technician assignment.", time: "Just now" },
];

export default function AgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState("CEO");
  const [messages, setMessages] = useState(sampleMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input, time: "Just now" }]);
    setInput("");
    // Simulate agent response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "agent", agent: selectedAgent, content: `Processing your request about "${input}"... I'll have the results ready shortly.`, time: "Just now" },
      ]);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Command Center</h1>
        <p className="text-muted-foreground mt-1">Chat with your AI agents to manage every aspect of your business</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Agent List */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Agents</h2>
          {agentList.map((agent) => (
            <button
              key={agent.type}
              onClick={() => setSelectedAgent(agent.type)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                selectedAgent === agent.type
                  ? "bg-primary/10 border border-primary/30"
                  : "hover:bg-muted border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${agent.bg}`}>
                  <agent.icon className={`h-4 w-4 ${agent.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{agent.type}</p>
                  <p className="text-xs text-muted-foreground truncate">{agent.description}</p>
                </div>
                <div className={`h-2 w-2 rounded-full ${
                  agent.status === "Active" ? "bg-green-500" :
                  agent.status === "On Call" ? "bg-amber-500" : "bg-gray-400"
                }`} />
              </div>
            </button>
          ))}
        </div>

        {/* Chat Panel */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 bg-primary/10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {selectedAgent.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{selectedAgent} Agent</CardTitle>
                  <CardDescription>Active • Responding in real-time</CardDescription>
                </div>
              </div>
              <Badge variant="success" className="text-xs">Connected</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[500px] p-4">
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] ${msg.role === "user" ? "order-1" : ""}`}>
                      {msg.role === "agent" && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-muted-foreground">{msg.agent} Agent</span>
                          <span className="text-xs text-muted-foreground">{msg.time}</span>
                        </div>
                      )}
                      <div className={`rounded-lg px-4 py-2.5 text-sm ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
          <div className="border-t p-4">
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
              <Input
                placeholder={`Ask the ${selectedAgent} agent...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}