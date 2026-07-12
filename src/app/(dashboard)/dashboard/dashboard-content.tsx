"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Truck,
  Users,
  Route,
  Fuel,
  DollarSign,
  TrendingUp,
  Wrench,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  MapPin,
  Activity,
  Plus,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";

import { StatCard } from "@/components/shared/stat-card";
import { NotificationsPanel } from "@/components/shared/notifications-panel";
import { FleetMapPreview } from "@/components/shared/fleet-map-preview";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn, formatCurrency, getInitials } from "@/lib/utils";
import type { AIInsight, DashboardKPIs } from "@/types";

export interface DashboardPageData {
  profileName: string;
  kpis: DashboardKPIs;
  revenueData: Array<{ month: string; revenue: number; fuel: number; maintenance: number }>;
  fleetStatusData: Array<{ name: string; value: number; fill: string }>;
  tripActivityData: Array<{ day: string; trips: number; completed: number }>;
  recentTrips: Array<{
    id: string;
    source: string;
    destination: string;
    driver: string;
    vehicle: string;
    status: string;
    distance: string;
  }>;
  recentActivities: Array<{ time: string; event: string; type: "success" | "warning" | "info" }>;
  aiInsights: AIInsight[];
  topDrivers: Array<{ name: string; trips: number; score: number; distance: string }>;
}

interface DashboardContentProps {
  data: DashboardPageData;
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export function DashboardContent({ data }: DashboardContentProps) {
  const {
    profileName,
    kpis,
    revenueData,
    fleetStatusData,
    tripActivityData,
    recentTrips,
    recentActivities,
    aiInsights,
    topDrivers,
  } = data;

  const hasRevenueData = revenueData.some((item) => item.revenue > 0 || item.fuel > 0 || item.maintenance > 0);
  const hasFleetData = fleetStatusData.some((item) => item.value > 0);
  const hasTripActivity = tripActivityData.some((item) => item.trips > 0 || item.completed > 0);
  const hasRecentTrips = recentTrips.length > 0;
  const hasRecentActivities = recentActivities.length > 0;
  const hasInsights = aiInsights.length > 0;
  const hasDrivers = topDrivers.length > 0;

  const displayName = profileName.trim() || "there";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Dashboard
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">
            Welcome back, {displayName}. Here&apos;s your fleet overview.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5">
            <BarChart3 className="h-4 w-4" />
            Reports
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New Trip
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          title="Total Revenue"
          value={formatCurrency(kpis.total_revenue)}
          change="+18.2% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-emerald-600 dark:text-emerald-400"
          glowClass="stat-glow-green"
        />
        <StatCard
          title="Active Vehicles"
          value={`${kpis.on_trip_vehicles}`}
          change={`${kpis.total_vehicles} total`}
          changeType="neutral"
          icon={Truck}
          iconColor="text-blue-600 dark:text-blue-400"
          glowClass="stat-glow-blue"
          subtitle={`${kpis.fleet_utilization}% utilization`}
        />
        <StatCard
          title="Active Trips"
          value={`${kpis.active_trips}`}
          change="+8 today"
          changeType="positive"
          icon={Route}
          iconColor="text-purple-600 dark:text-purple-400"
          glowClass="stat-glow-purple"
        />
        <StatCard
          title="Fuel Efficiency"
          value={`${kpis.avg_fuel_efficiency} km/L`}
          change="+5.3% improvement"
          changeType="positive"
          icon={Fuel}
          iconColor="text-amber-600 dark:text-amber-400"
          glowClass="stat-glow-amber"
        />
      </motion.div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Revenue Chart — spans 4 columns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-4"
        >
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue, fuel, and maintenance costs</CardDescription>
                </div>
                <Badge variant="success" className="text-xs">+18.2%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {hasRevenueData ? (
                <>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorFuel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                        <XAxis dataKey="month" stroke="var(--muted-fg)" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="var(--muted-fg)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                        <RechartsTooltip
                          contentStyle={{
                            background: "var(--card-bg)",
                            border: "1px solid var(--border-color)",
                            borderRadius: "12px",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            fontSize: "12px",
                          }}
                          formatter={(value) => [`$${Number(value).toLocaleString()}`, undefined]}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} fill="url(#colorRevenue)" />
                        <Area type="monotone" dataKey="fuel" stroke="#f59e0b" strokeWidth={2} fill="url(#colorFuel)" />
                        <Area type="monotone" dataKey="maintenance" stroke="#ef4444" strokeWidth={1.5} fill="transparent" strokeDasharray="4 4" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-6 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                      Revenue
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                      Fuel Cost
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      Maintenance
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-[300px] items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] text-center text-sm text-[var(--muted-fg)]">
                  No revenue data has been recorded yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Fleet Status Donut — spans 3 columns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3"
        >
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Fleet Status</CardTitle>
              <CardDescription>{kpis.total_vehicles} vehicles total</CardDescription>
            </CardHeader>
            <CardContent>
              {hasFleetData ? (
                <>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={fleetStatusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={85}
                          paddingAngle={4}
                          dataKey="value"
                          strokeWidth={0}
                        >
                          {fleetStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <RechartsTooltip
                          contentStyle={{
                            background: "var(--card-bg)",
                            border: "1px solid var(--border-color)",
                            borderRadius: "12px",
                            fontSize: "12px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {fleetStatusData.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                        <span className="text-xs text-[var(--muted-fg)]">{item.name}</span>
                        <span className="ml-auto text-xs font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-[var(--muted-fg)]">Fleet Utilization</span>
                      <span className="text-sm font-bold text-[var(--primary)]">{kpis.fleet_utilization}%</span>
                    </div>
                    <Progress value={kpis.fleet_utilization} />
                  </div>
                </>
              ) : (
                <div className="flex h-[200px] items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] text-center text-sm text-[var(--muted-fg)]">
                  No vehicle status data is available yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Trip Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-4"
        >
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Trip Activity</CardTitle>
              <CardDescription>This week&apos;s trip performance</CardDescription>
            </CardHeader>
            <CardContent>
              {hasTripActivity ? (
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tripActivityData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                      <XAxis dataKey="day" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                      <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                      <RechartsTooltip
                        contentStyle={{
                          background: "var(--card-bg)",
                          border: "1px solid var(--border-color)",
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="trips" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="completed" fill="#22c55e" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex h-[200px] items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] text-center text-sm text-[var(--muted-fg)]">
                  No trip activity has been logged yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="lg:col-span-4"
        >
          <Card className="h-full border-[var(--accent)]/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                <CardTitle className="text-base">AI Insights</CardTitle>
              </div>
              <CardDescription>Powered by AI fleet analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {hasInsights ? (
                  aiInsights.map((insight) => (
                    <div
                      key={insight.id}
                      className={cn(
                        "rounded-xl border p-3 text-sm transition-all duration-200 card-hover cursor-pointer",
                        insight.type === "warning" && "border-amber-200 bg-amber-50/50 dark:border-amber-800/50 dark:bg-amber-950/20",
                        insight.type === "info" && "border-blue-200 bg-blue-50/50 dark:border-blue-800/50 dark:bg-blue-950/20",
                        insight.type === "success" && "border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/50 dark:bg-emerald-950/20",
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg">{insight.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-xs">{insight.title}</p>
                          <p className="text-xs text-[var(--muted-fg)] mt-0.5 line-clamp-2">{insight.description}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-dashed border-[var(--border-color)] p-3 text-sm text-[var(--muted-fg)]">
                    No AI insights are available yet. Once trips and fleet events are recorded, they will appear here.
                  </div>
                )}
              </div>
              <Link href="/ai-assistant">
                <Button variant="ghost" size="sm" className="w-full mt-3 text-[var(--accent)] hover:text-[var(--accent)] gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ask AI Assistant
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-4"
        >
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Activity</CardTitle>
              <CardDescription>Latest fleet events</CardDescription>
            </CardHeader>
            <CardContent>
              {hasRecentActivities ? (
                <div className="space-y-4">
                  {recentActivities.map((activity, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white text-xs",
                        activity.type === "success" && "bg-emerald-500",
                        activity.type === "warning" && "bg-amber-500",
                        activity.type === "info" && "bg-blue-500",
                      )}>
                        {activity.type === "success" && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {activity.type === "warning" && <AlertTriangle className="h-3.5 w-3.5" />}
                        {activity.type === "info" && <Activity className="h-3.5 w-3.5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium leading-tight">{activity.event}</p>
                        <p className="text-[10px] text-[var(--muted-fg)] mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--border-color)] p-3 text-sm text-[var(--muted-fg)]">
                  No recent fleet activity yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Third Row — Recent Trips Table + Top Drivers */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Trips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Recent Trips</CardTitle>
                  <CardDescription>Latest dispatch and delivery activity</CardDescription>
                </div>
                <Link href="/trips">
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    View All <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)]">
                      <th className="text-left font-medium text-[var(--muted-fg)] pb-3 text-xs">Trip</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] pb-3 text-xs">Route</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] pb-3 text-xs hidden md:table-cell">Driver</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] pb-3 text-xs hidden lg:table-cell">Distance</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] pb-3 text-xs">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hasRecentTrips ? (
                      recentTrips.map((trip) => (
                        <tr key={trip.id} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                          <td className="py-3">
                            <span className="font-mono text-xs font-medium text-[var(--primary)]">{trip.id}</span>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-1.5 text-xs">
                              <MapPin className="h-3 w-3 text-[var(--muted-fg)]" />
                              <span>{trip.source}</span>
                              <ArrowRight className="h-3 w-3 text-[var(--muted-fg)]" />
                              <span>{trip.destination}</span>
                            </div>
                          </td>
                          <td className="py-3 hidden md:table-cell">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-[10px] bg-[var(--muted)]">{getInitials(trip.driver)}</AvatarFallback>
                              </Avatar>
                              <span className="text-xs">{trip.driver}</span>
                            </div>
                          </td>
                          <td className="py-3 hidden lg:table-cell">
                            <span className="text-xs text-[var(--muted-fg)]">{trip.distance}</span>
                          </td>
                          <td className="py-3">
                            <Badge variant={trip.status === "Completed" ? "success" : "info"} className="text-[10px]">
                              {trip.status}
                            </Badge>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-sm text-[var(--muted-fg)]">
                          No recent trips have been created yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Drivers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Top Drivers</CardTitle>
              <CardDescription>Best performing this month</CardDescription>
            </CardHeader>
            <CardContent>
              {hasDrivers ? (
                <>
                  <div className="space-y-4">
                    {topDrivers.map((driver, i) => (
                      <div key={driver.name} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white text-xs font-bold">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{driver.name}</p>
                          <p className="text-[11px] text-[var(--muted-fg)]">{driver.trips} trips · {driver.distance}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={driver.score >= 95 ? "success" : "info"} className="text-[10px]">
                            {driver.score}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[var(--muted-fg)]">Quick Actions</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Link href="/fleet">
                        <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-9">
                          <Truck className="h-3.5 w-3.5" />
                          Add Vehicle
                        </Button>
                      </Link>
                      <Link href="/trips">
                        <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-9">
                          <Route className="h-3.5 w-3.5" />
                          New Trip
                        </Button>
                      </Link>
                      <Link href="/maintenance">
                        <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-9">
                          <Wrench className="h-3.5 w-3.5" />
                          Log Maint.
                        </Button>
                      </Link>
                      <Link href="/fuel">
                        <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-9">
                          <Fuel className="h-3.5 w-3.5" />
                          Log Fuel
                        </Button>
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--border-color)] p-3 text-sm text-[var(--muted-fg)]">
                  No driver activity has been recorded yet.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <NotificationsPanel
          items={[
            {
              id: "notif-1",
              title: "Maintenance Due",
              message: "Vehicle TRK-007 is due for routine service within three days.",
              type: "warning",
              createdAt: "2h ago",
              unread: true,
            },
            {
              id: "notif-2",
              title: "Trip Completed",
              message: "Trip TRP-0142 finished successfully and has been reconciled.",
              type: "success",
              createdAt: "4h ago",
            },
            {
              id: "notif-3",
              title: "Driver Follow-up",
              message: "A license renewal reminder should be reviewed before the next shift.",
              type: "info",
              createdAt: "Today",
            },
          ]}
        />
        <FleetMapPreview
          vehicles={[
            { id: "veh-1", name: "TRK-007", status: "On Trip", location: "Mumbai Hub" },
            { id: "veh-2", name: "VAN-05", status: "Available", location: "Delhi Yard" },
            { id: "veh-3", name: "TRK-012", status: "In Shop", location: "Service Bay" },
          ]}
        />
      </div>
    </div>
  );
}
