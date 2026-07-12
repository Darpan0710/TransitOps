"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Fuel, Plus, Search, Download, DollarSign, TrendingDown, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { StatCard } from "@/components/shared/stat-card";
import { formatCurrency } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const fuelLogs = [
  { id: "1", vehicle: "TRK-001", liters: 120, cost: 156, station: "IndianOil Highway", date: "2025-07-12", odometer: 145200 },
  { id: "2", vehicle: "TRK-003", liters: 95, cost: 123.5, station: "HP Petroleum", date: "2025-07-11", odometer: 198400 },
  { id: "3", vehicle: "VAN-05", liters: 45, cost: 58.5, station: "BPCL City", date: "2025-07-11", odometer: 32100 },
  { id: "4", vehicle: "TRK-009", liters: 110, cost: 143, station: "Shell Express", date: "2025-07-10", odometer: 89200 },
  { id: "5", vehicle: "TRK-015", liters: 130, cost: 169, station: "Reliance Fuel", date: "2025-07-10", odometer: 178500 },
  { id: "6", vehicle: "VAN-12", liters: 38, cost: 49.4, station: "IndianOil Metro", date: "2025-07-09", odometer: 54300 },
  { id: "7", vehicle: "TRK-012", liters: 145, cost: 188.5, station: "HP Highway", date: "2025-07-08", odometer: 212000 },
  { id: "8", vehicle: "VAN-18", liters: 42, cost: 54.6, station: "BPCL Express", date: "2025-07-08", odometer: 15600 },
];

const monthlyFuel = [
  { month: "Jan", cost: 6800, liters: 5230 },
  { month: "Feb", cost: 7200, liters: 5540 },
  { month: "Mar", cost: 6500, liters: 5000 },
  { month: "Apr", cost: 7800, liters: 6000 },
  { month: "May", cost: 7100, liters: 5460 },
  { month: "Jun", cost: 8200, liters: 6310 },
];

const vehicleFuel = [
  { vehicle: "TRK-001", cost: 4200, efficiency: 7.8 },
  { vehicle: "TRK-003", cost: 3800, efficiency: 8.2 },
  { vehicle: "TRK-012", cost: 5100, efficiency: 4.2 },
  { vehicle: "VAN-05", cost: 1200, efficiency: 12.4 },
  { vehicle: "TRK-015", cost: 4500, efficiency: 7.6 },
];

export default function FuelPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const totalCost = fuelLogs.reduce((a, f) => a + f.cost, 0);
  const totalLiters = fuelLogs.reduce((a, f) => a + f.liters, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Fuel & Expenses</h1>
          <p className="text-sm text-[var(--muted-fg)]">Track fuel consumption, costs, and operational expenses.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-4 w-4" />Export</Button>
          <Button size="sm" className="gap-1.5" onClick={() => setIsAddOpen(true)}><Plus className="h-4 w-4" />Log Fuel</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Fuel Cost" value={formatCurrency(totalCost)} change="-3.2% vs last month" changeType="positive" icon={DollarSign} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Total Liters" value={`${totalLiters.toLocaleString()} L`} icon={Fuel} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Avg Cost/Liter" value={`$${(totalCost / totalLiters).toFixed(2)}`} icon={TrendingDown} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Fuel Entries" value={fuelLogs.length} subtitle="This month" icon={BarChart3} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Monthly Fuel Costs</CardTitle><CardDescription>Fuel spend trend over 6 months</CardDescription></CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyFuel} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" tickFormatter={(v) => `$${v / 1000}k`} />
                  <RechartsTooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="cost" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Vehicle Fuel Efficiency</CardTitle><CardDescription>km/L by vehicle — lower is concerning</CardDescription></CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vehicleFuel} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
                  <XAxis type="number" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                  <YAxis type="category" dataKey="vehicle" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" width={60} />
                  <RechartsTooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="efficiency" fill="#3b82f6" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4"><CardTitle className="text-base">Recent Fuel Logs</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Vehicle</th>
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Liters</th>
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Cost</th>
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">Station</th>
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Odometer</th>
                <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Date</th>
              </tr></thead>
              <tbody>
                {fuelLogs.map((log, i) => (
                  <motion.tr key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                    <td className="px-6 py-3"><Badge variant="secondary" className="font-mono text-[10px]">{log.vehicle}</Badge></td>
                    <td className="px-6 py-3 text-xs">{log.liters} L</td>
                    <td className="px-6 py-3 text-xs font-medium">${log.cost.toFixed(2)}</td>
                    <td className="px-6 py-3 text-xs text-[var(--muted-fg)] hidden md:table-cell">{log.station}</td>
                    <td className="px-6 py-3 text-xs text-[var(--muted-fg)] hidden lg:table-cell">{log.odometer.toLocaleString()} km</td>
                    <td className="px-6 py-3 text-xs">{new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader><DialogTitle>Log Fuel</DialogTitle><DialogDescription>Record a fuel fill-up for a vehicle.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Vehicle</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent><SelectItem value="TRK-001">TRK-001</SelectItem><SelectItem value="VAN-05">VAN-05</SelectItem><SelectItem value="TRK-015">TRK-015</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Liters</Label><Input type="number" placeholder="e.g., 120" /></div>
              <div className="space-y-2"><Label>Cost ($)</Label><Input type="number" placeholder="e.g., 156" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Station</Label><Input placeholder="e.g., Shell Express" /></div>
              <div className="space-y-2"><Label>Date</Label><Input type="date" /></div>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button><Button onClick={() => setIsAddOpen(false)}>Log Fuel</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
