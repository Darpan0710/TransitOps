"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, Download, Sparkles, TrendingUp, DollarSign, Fuel, Truck, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/utils";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Legend,
} from "recharts";

const revenueByMonth = [
  { month: "Jan", revenue: 42000, costs: 10000, profit: 32000 },
  { month: "Feb", revenue: 38500, costs: 10000, profit: 28500 },
  { month: "Mar", revenue: 45000, costs: 10600, profit: 34400 },
  { month: "Apr", revenue: 48200, costs: 10200, profit: 38000 },
  { month: "May", revenue: 52000, costs: 10700, profit: 41300 },
  { month: "Jun", revenue: 58800, costs: 10800, profit: 48000 },
];

const fleetUtilization = [
  { month: "Jan", utilization: 65 }, { month: "Feb", utilization: 68 },
  { month: "Mar", utilization: 72 }, { month: "Apr", utilization: 70 },
  { month: "May", utilization: 74 }, { month: "Jun", utilization: 73 },
];

const vehicleROI = [
  { vehicle: "TRK-001", roi: 28 }, { vehicle: "TRK-003", roi: 22 },
  { vehicle: "VAN-05", roi: 35 }, { vehicle: "TRK-009", roi: 18 },
  { vehicle: "TRK-012", roi: 12 }, { vehicle: "TRK-015", roi: 25 },
];

const costBreakdown = [
  { name: "Fuel", value: 45200, fill: "#f59e0b" },
  { name: "Maintenance", value: 18700, fill: "#ef4444" },
  { name: "Tolls", value: 8400, fill: "#3b82f6" },
  { name: "Insurance", value: 12000, fill: "#8b5cf6" },
  { name: "Other", value: 3200, fill: "#94a3b8" },
];

const driverScores = [
  { name: "Raj P.", score: 96, trips: 28 }, { name: "Arun K.", score: 94, trips: 24 },
  { name: "Suresh M.", score: 92, trips: 22 }, { name: "Vikram S.", score: 91, trips: 20 },
  { name: "Amit R.", score: 88, trips: 18 }, { name: "Deepak J.", score: 87, trips: 15 },
];

const tooltipStyle = { background: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "12px", fontSize: "12px" };

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Reports & Analytics</h1>
          <p className="text-sm text-[var(--muted-fg)]">Interactive charts, ROI analysis, and exportable reports.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="gap-1.5"><Sparkles className="h-4 w-4 text-[var(--accent)]" />AI Report</Button>
          <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-4 w-4" />Export CSV</Button>
        </div>
      </div>

      {/* AI Report Summary */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-[var(--accent)]/20 bg-gradient-to-r from-[var(--accent)]/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                <Sparkles className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  AI Fleet Summary
                  <Badge variant="purple" className="text-[10px]">Auto-generated</Badge>
                </h3>
                <p className="text-sm text-[var(--muted-fg)] leading-relaxed">
                  Your fleet utilization improved to <strong className="text-[var(--fg)]">73.2%</strong> this month, up from 70% last month.
                  Revenue grew <strong className="text-[var(--fg)]">18.2%</strong> to $284.5K. Fuel costs decreased 3.2% due to route optimizations.
                  Vehicle TRK-012 has the lowest ROI at 12% — recommend reviewing maintenance history and fuel efficiency.
                  Top performer: VAN-05 with 35% ROI and highest fuel efficiency at 12.4 km/L.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList>
          <TabsTrigger value="revenue" className="gap-1.5"><DollarSign className="h-3.5 w-3.5" />Revenue</TabsTrigger>
          <TabsTrigger value="fleet" className="gap-1.5"><Truck className="h-3.5 w-3.5" />Fleet</TabsTrigger>
          <TabsTrigger value="fuel" className="gap-1.5"><Fuel className="h-3.5 w-3.5" />Fuel</TabsTrigger>
          <TabsTrigger value="drivers" className="gap-1.5"><Users className="h-3.5 w-3.5" />Drivers</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Revenue vs Costs</CardTitle><CardDescription>Monthly breakdown of revenue and operational costs</CardDescription></CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueByMonth} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="rRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} /></linearGradient>
                        <linearGradient id="rCost" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} /><stop offset="95%" stopColor="#ef4444" stopOpacity={0} /></linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" tickFormatter={(v) => `$${v/1000}k`} />
                      <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`]} />
                      <Area type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} fill="url(#rRev)" />
                      <Area type="monotone" dataKey="costs" stroke="#ef4444" strokeWidth={2} fill="url(#rCost)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Cost Breakdown</CardTitle><CardDescription>Operational cost distribution</CardDescription></CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={costBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value" strokeWidth={0}>
                        {costBreakdown.map((entry, i) => (<Cell key={i} fill={entry.fill} />))}
                      </Pie>
                      <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {costBreakdown.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                      <span className="text-xs text-[var(--muted-fg)]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fleet">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Fleet Utilization</CardTitle><CardDescription>Monthly utilization percentage</CardDescription></CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fleetUtilization} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                      <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" domain={[50, 100]} tickFormatter={(v) => `${v}%`} />
                      <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v)}%`]} />
                      <Line type="monotone" dataKey="utilization" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Vehicle ROI</CardTitle><CardDescription>Return on investment by vehicle</CardDescription></CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={vehicleROI} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                      <XAxis dataKey="vehicle" fontSize={10} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" tickFormatter={(v) => `${v}%`} />
                      <RTooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v)}%`]} />
                      <Bar dataKey="roi" radius={[6, 6, 0, 0]}>
                        {vehicleROI.map((entry, i) => (<Cell key={i} fill={entry.roi >= 20 ? "#22c55e" : entry.roi >= 15 ? "#f59e0b" : "#ef4444"} />))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fuel">
          <Card>
            <CardContent className="p-12 text-center">
              <Fuel className="h-12 w-12 mx-auto text-[var(--muted-fg)] mb-4" />
              <h3 className="text-lg font-semibold mb-2">Fuel Reports</h3>
              <p className="text-sm text-[var(--muted-fg)] mb-4">Detailed fuel efficiency, consumption trends, and cost analysis charts.</p>
              <Button variant="outline" className="gap-1.5"><ArrowRight className="h-4 w-4" />View Fuel Dashboard</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drivers">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Driver Performance Scores</CardTitle><CardDescription>Safety scores and trip counts</CardDescription></CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={driverScores} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                    <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" domain={[70, 100]} />
                    <RTooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="trips" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
