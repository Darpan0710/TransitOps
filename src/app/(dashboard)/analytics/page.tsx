"use client";

import React from "react";
import { TrendingUp, BarChart3, Fuel, DollarSign, Truck, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/shared/stat-card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip } from "recharts";

const trendData = [
  { month: "Jan", efficiency: 7.8, utilization: 65, revenue: 42 },
  { month: "Feb", efficiency: 7.6, utilization: 68, revenue: 38 },
  { month: "Mar", efficiency: 8.1, utilization: 72, revenue: 45 },
  { month: "Apr", efficiency: 8.3, utilization: 70, revenue: 48 },
  { month: "May", efficiency: 8.0, utilization: 74, revenue: 52 },
  { month: "Jun", efficiency: 8.4, utilization: 73, revenue: 59 },
];

const tooltipStyle = { background: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "12px", fontSize: "12px" };

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Analytics</h1>
        <p className="text-sm text-[var(--muted-fg)]">Deep-dive into fleet performance trends and comparative analysis.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Revenue Growth" value="+18.2%" change="vs last month" changeType="positive" icon={TrendingUp} iconColor="text-emerald-600" glowClass="stat-glow-green" />
        <StatCard title="Cost Reduction" value="-3.2%" change="Fuel optimized" changeType="positive" icon={DollarSign} iconColor="text-blue-600" glowClass="stat-glow-blue" />
        <StatCard title="Fleet Utilization" value="73.2%" change="+3.2% MoM" changeType="positive" icon={Truck} iconColor="text-purple-600" glowClass="stat-glow-purple" />
        <StatCard title="Avg Efficiency" value="8.4 km/L" change="+5.3%" changeType="positive" icon={Fuel} iconColor="text-amber-600" glowClass="stat-glow-amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue growth over 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="aRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" tickFormatter={(v) => `$${v}k`} />
                  <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v)}K`]} />
                  <Area type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2.5} fill="url(#aRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Fuel Efficiency Trend</CardTitle>
            <CardDescription>Fleet-wide average km/L</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="aEff" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" domain={[6, 10]} tickFormatter={(v) => `${v} km/L`} />
                  <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v)} km/L`]} />
                  <Area type="monotone" dataKey="efficiency" stroke="#3b82f6" strokeWidth={2.5} fill="url(#aEff)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
