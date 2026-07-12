"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Wrench, Plus, Search, MoreHorizontal, Eye, CheckCircle2, Clock, AlertTriangle, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatCard } from "@/components/shared/stat-card";
import { formatCurrency } from "@/lib/utils";

const maintenanceLogs = [
  { id: "1", vehicle: "TRK-007", type: "Routine", description: "Oil change and filter replacement", cost: 450, vendor: "FleetCare Auto", opened_at: "2025-07-10", closed_at: null, is_active: true },
  { id: "2", vehicle: "VAN-12", type: "Repair", description: "Brake pad replacement and rotor resurfacing", cost: 1200, vendor: "BrakeMax Services", opened_at: "2025-07-08", closed_at: "2025-07-09", is_active: false },
  { id: "3", vehicle: "TRK-003", type: "Inspection", description: "Annual DOT inspection and compliance check", cost: 350, vendor: "DOT Inspections Inc", opened_at: "2025-07-06", closed_at: "2025-07-06", is_active: false },
  { id: "4", vehicle: "TRK-009", type: "Emergency", description: "Transmission failure — full rebuild required", cost: 8500, vendor: "PowerTrain Specialists", opened_at: "2025-07-04", closed_at: "2025-07-08", is_active: false },
  { id: "5", vehicle: "VAN-05", type: "Routine", description: "Tire rotation and alignment", cost: 280, vendor: "TireWorld", opened_at: "2025-07-03", closed_at: "2025-07-03", is_active: false },
  { id: "6", vehicle: "TRK-012", type: "Repair", description: "Fuel injector replacement — low fuel efficiency flagged by AI", cost: 1800, vendor: "DieselTech Pro", opened_at: "2025-07-11", closed_at: null, is_active: true },
  { id: "7", vehicle: "PKP-02", type: "Routine", description: "AC system recharge and cabin filter", cost: 220, vendor: "CoolAir Fleet", opened_at: "2025-07-01", closed_at: "2025-07-01", is_active: false },
];

export default function MaintenancePage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filtered = maintenanceLogs.filter((m) => {
    const matchSearch = m.vehicle.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || m.type === typeFilter;
    return matchSearch && matchType;
  });

  const totalCost = maintenanceLogs.reduce((a, m) => a + m.cost, 0);
  const activeCount = maintenanceLogs.filter((m) => m.is_active).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Maintenance</h1>
          <p className="text-sm text-[var(--muted-fg)]">Track maintenance records, costs, and vehicle health.</p>
        </div>
        <Button size="sm" className="gap-1.5" onClick={() => setIsAddOpen(true)}><Plus className="h-4 w-4" />Log Maintenance</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Repairs" value={activeCount} icon={Wrench} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Completed" value={maintenanceLogs.length - activeCount} change="This month" changeType="neutral" icon={CheckCircle2} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Total Cost" value={formatCurrency(totalCost)} change="-8% vs last month" changeType="positive" icon={Wrench} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Avg Cost/Job" value={formatCurrency(Math.round(totalCost / maintenanceLogs.length))} icon={Wrench} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search maintenance..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px] h-9 text-xs"><SelectValue placeholder="Type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Routine">Routine</SelectItem>
                <SelectItem value="Repair">Repair</SelectItem>
                <SelectItem value="Inspection">Inspection</SelectItem>
                <SelectItem value="Emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Vehicle</th>
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Type</th>
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">Description</th>
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Vendor</th>
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Cost</th>
                  <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Status</th>
                  <th className="text-right font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log, i) => (
                  <motion.tr key={log.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                    <td className="px-6 py-4"><Badge variant="secondary" className="font-mono text-[10px]">{log.vehicle}</Badge></td>
                    <td className="px-6 py-4">
                      <Badge variant={log.type === "Emergency" ? "danger" : log.type === "Repair" ? "warning" : log.type === "Inspection" ? "info" : "secondary"} className="text-[10px]">{log.type}</Badge>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell"><span className="text-xs line-clamp-1 max-w-[250px]">{log.description}</span></td>
                    <td className="px-6 py-4 hidden lg:table-cell"><span className="text-xs text-[var(--muted-fg)]">{log.vendor}</span></td>
                    <td className="px-6 py-4"><span className="text-xs font-medium">{formatCurrency(log.cost)}</span></td>
                    <td className="px-6 py-4">
                      {log.is_active ? (
                        <Badge variant="warning" className="text-[10px] gap-1"><Clock className="h-3 w-3" />Active</Badge>
                      ) : (
                        <Badge variant="success" className="text-[10px] gap-1"><CheckCircle2 className="h-3 w-3" />Closed</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer gap-2"><Eye className="h-4 w-4" />View Details</DropdownMenuItem>
                          {log.is_active && <DropdownMenuItem className="cursor-pointer gap-2 text-emerald-600"><CheckCircle2 className="h-4 w-4" />Close Maintenance</DropdownMenuItem>}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader><DialogTitle>Log Maintenance</DialogTitle><DialogDescription>Opening maintenance will set the vehicle status to &quot;In Shop&quot;.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehicle</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TRK-001">TRK-001</SelectItem><SelectItem value="VAN-05">VAN-05</SelectItem><SelectItem value="TRK-015">TRK-015</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Routine">Routine</SelectItem><SelectItem value="Repair">Repair</SelectItem><SelectItem value="Inspection">Inspection</SelectItem><SelectItem value="Emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2"><Label>Description</Label><Textarea placeholder="Describe the maintenance work..." /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Estimated Cost ($)</Label><Input type="number" placeholder="e.g., 500" /></div>
              <div className="space-y-2"><Label>Vendor</Label><Input placeholder="e.g., AutoCare Inc" /></div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 p-3">
              <p className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" />This will change the vehicle status to &quot;In Shop&quot; and remove it from the dispatch pool.</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsAddOpen(false)}>Open Maintenance</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
