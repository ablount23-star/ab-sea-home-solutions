"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, ThumbsUp, MessageSquare, TrendingUp } from "lucide-react";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const satisfactionData = [
  { category: "Overall", score: 4.8, change: 0.3, responses: 128 },
  { category: "Quality", score: 4.7, change: 0.1, responses: 124 },
  { category: "Timeliness", score: 4.5, change: -0.2, responses: 120 },
  { category: "Communication", score: 4.9, change: 0.4, responses: 126 },
  { category: "Value", score: 4.6, change: 0.2, responses: 118 },
];

const recentReviews = [
  { customer: "Mike J.", rating: 5, text: "Excellent service! The technician was prompt and professional.", date: "2 days ago" },
  { customer: "Sarah D.", rating: 4, text: "Good work overall. A bit of a wait but quality was great.", date: "4 days ago" },
  { customer: "Tom W.", rating: 5, text: "Best HVAC company I've ever used. Highly recommend!", date: "1 week ago" },
  { customer: "Lisa B.", rating: 4, text: "Scheduling was easy and the work was done right.", date: "1 week ago" },
  { customer: "Rob T.", rating: 5, text: "They fixed my roof leak quickly. Fair pricing too.", date: "2 weeks ago" },
];

export default function SatisfactionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customer Satisfaction</h1>
        <p className="text-muted-foreground mt-1">Monitor satisfaction scores and reviews</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">Satisfaction Scores</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            {satisfactionData.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span>{item.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{item.score}</span>
                    <Badge variant={item.change >= 0 ? "success" : "destructive"} className="text-[10px]">
                      {item.change >= 0 ? "+" : ""}{item.change}
                    </Badge>
                  </div>
                </div>
                <Progress value={(item.score / 5) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg">Recent Reviews</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {recentReviews.map((review, i) => (
              <div key={i} className="pb-4 border-b last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{review.customer}</span>
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className={`h-3 w-3 ${j < review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.text}</p>
                <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}