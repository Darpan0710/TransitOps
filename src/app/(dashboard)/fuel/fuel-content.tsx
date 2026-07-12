"use client";

import React, { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Fuel, Plus, Search, Download, DollarSign, TrendingDown, BarChart3, ChevronLeft, ChevronRight, Trash2, Edit, Eye } from "lucide-react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { StatCard } from "@/components/shared/stat-card";
import { formatCurrency } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { createFuelLog, deleteFuelLog, updateFuelLog, type FuelActionState } from "./actions";

export interface FuelLogRow {
  id: string;
  vehicle: string;
  liters: number;
  cost: number;
  station?: string | null;
  odometer_at?: number | null;
  date: string;
}

export interface MonthlyFuelPoint {
  month: string;
  cost: number;
  liters: number;
}

export interface VehicleFuelPoint {
  vehicle: string;
  cost: number;
  efficiency: number;
}

interface FuelContentProps {
  fuelLogs: FuelLogRow[];
  monthlyFuel: MonthlyFuelPoint[];
  vehicleFuel: VehicleFuelPoint[];
  vehicles: Array<{ id: string; reg_number: string }>;
}

interface FuelFormState {
  vehicle_id: string;
  liters: string;
  cost: string;
  station: string;
  odometer_at: string;
  date: string;
}

const emptyFormState: FuelFormState = { vehicle_id: "", liters: "", cost: "", station: "", odometer_at: "", date: "" };
const emptyActionState: FuelActionState = { success: false, message: "" };

export function FuelContent({ fuelLogs, monthlyFuel, vehicleFuel, vehicles }: FuelContentProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<FuelLogRow | null>(null);
  const [formState, setFormState] = useState<FuelFormState>(emptyFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const filteredLogs = useMemo(() => fuelLogs.filter((fuelLog) => fuelLog.vehicle.toLowerCase().includes(search.toLowerCase()) || fuelLog.station?.toLowerCase().includes(search.toLowerCase() ?? "")), [fuelLogs, search]);
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const paginatedLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);

  const totalCost = fuelLogs.reduce((total, fuelLog) => total + fuelLog.cost, 0);
  const totalLiters = fuelLogs.reduce((total, fuelLog) => total + fuelLog.liters, 0);

  const resetForm = () => {
    setFormState(emptyFormState);
    setFormErrors({});
  };

  const openCreate = () => {
    resetForm();
    setSelectedLog(null);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    setIsAddOpen(true);
  };

  const openEdit = (fuelLog: FuelLogRow) => {
    setSelectedLog(fuelLog);
    setFormState({
      vehicle_id: vehicles.find((vehicle) => vehicle.reg_number === fuelLog.vehicle)?.id ?? "",
      liters: String(fuelLog.liters),
      cost: String(fuelLog.cost),
      station: fuelLog.station ?? "",
      odometer_at: fuelLog.odometer_at ? String(fuelLog.odometer_at) : "",
      date: fuelLog.date,
    });
    setFormErrors({});
    setIsAddOpen(false);
    setIsDetailsOpen(false);
    setIsEditOpen(true);
  };

  const openDetails = (fuelLog: FuelLogRow) => {
    setSelectedLog(fuelLog);
    setIsAddOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(true);
  };

  const closeDialogs = () => {
    setIsAddOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    resetForm();
    setSelectedLog(null);
  };

  const submitFuelLog = async (mode: "create" | "edit", event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("vehicle_id", formState.vehicle_id);
    formData.set("liters", formState.liters);
    formData.set("cost", formState.cost);
    formData.set("station", formState.station);
    formData.set("odometer_at", formState.odometer_at);
    formData.set("date", formState.date);
    if (selectedLog?.id) formData.set("fuel_id", selectedLog.id);
    startTransition(async () => {
      const action = mode === "create" ? createFuelLog : updateFuelLog;
      const result = await action(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        closeDialogs();
        router.refresh();
      } else {
        setFormErrors(result.errors ?? {});
        toast.error(result.message);
      }
    });
  };

  const handleDelete = (fuelId: string) => {
    const formData = new FormData();
    formData.set("fuel_id", fuelId);
    startTransition(async () => {
      const result = await deleteFuelLog(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <div className="space-y-6">
      <Toaster richColors position="top-right" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Fuel & Expenses</h1>
          <p className="text-sm text-[var(--muted-fg)]">Track fuel consumption, costs, and operational expenses.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Log Fuel
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Fuel Cost" value={formatCurrency(totalCost)} change="Live data" changeType="positive" icon={DollarSign} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Total Liters" value={`${totalLiters.toLocaleString()} L`} icon={Fuel} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Avg Cost/Liter" value={`$${(totalCost / Math.max(1, totalLiters)).toFixed(2)}`} icon={TrendingDown} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Fuel Entries" value={fuelLogs.length} subtitle="This month" icon={BarChart3} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Monthly Fuel Costs</CardTitle>
            <CardDescription>Fuel spend trend over recent months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyFuel} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="var(--muted-fg)" tickFormatter={(value) => `$${value / 1000}k`} />
                  <RechartsTooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border-color)", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="cost" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Vehicle Fuel Efficiency</CardTitle>
            <CardDescription>Estimated efficiency by vehicle</CardDescription>
          </CardHeader>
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
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base">Recent Fuel Logs</CardTitle>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search logs..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="pl-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {fuelLogs.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No fuel logs have been recorded yet.</div>
          ) : filteredLogs.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No fuel logs match the current filters.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Vehicle</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Liters</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Cost</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">Station</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Odometer</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Date</th>
                      <th className="text-right font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedLogs.map((fuelLog, index) => (
                      <motion.tr key={fuelLog.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                        <td className="px-6 py-3">
                          <Badge variant="secondary" className="font-mono text-[10px]">{fuelLog.vehicle}</Badge>
                        </td>
                        <td className="px-6 py-3 text-xs">{fuelLog.liters} L</td>
                        <td className="px-6 py-3 text-xs font-medium">{formatCurrency(fuelLog.cost)}</td>
                        <td className="px-6 py-3 text-xs text-[var(--muted-fg)] hidden md:table-cell">{fuelLog.station ?? "—"}</td>
                        <td className="px-6 py-3 text-xs text-[var(--muted-fg)] hidden lg:table-cell">{fuelLog.odometer_at?.toLocaleString() ?? "—"} km</td>
                        <td className="px-6 py-3 text-xs">{new Date(fuelLog.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                        <td className="px-6 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon-sm" onClick={() => openDetails(fuelLog)}><Eye className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon-sm" onClick={() => openEdit(fuelLog)}><Edit className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(fuelLog.id)}><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-3 border-t border-[var(--border-color)] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[var(--muted-fg)]">Showing {paginatedLogs.length} of {filteredLogs.length} entries</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}><ChevronLeft className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">{page}</Button>
                  <Button variant="outline" size="icon-sm" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={isAddOpen || isEditOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>{isEditOpen ? "Edit Fuel Log" : "Log Fuel"}</DialogTitle>
            <DialogDescription>Record a fuel fill-up for a vehicle.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(event) => void submitFuelLog(isEditOpen ? "edit" : "create", event)}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Vehicle</Label>
                <Select value={formState.vehicle_id} onValueChange={(value) => setFormState((current) => ({ ...current, vehicle_id: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => <SelectItem key={vehicle.id} value={vehicle.id}>{vehicle.reg_number}</SelectItem>)}
                  </SelectContent>
                </Select>
                {formErrors.vehicle_id ? <p className="text-xs text-[var(--danger)]">{formErrors.vehicle_id}</p> : null}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Liters</Label>
                  <Input type="number" value={formState.liters} onChange={(event) => setFormState((current) => ({ ...current, liters: event.target.value }))} />
                  {formErrors.liters ? <p className="text-xs text-[var(--danger)]">{formErrors.liters}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label>Cost ($)</Label>
                  <Input type="number" value={formState.cost} onChange={(event) => setFormState((current) => ({ ...current, cost: event.target.value }))} />
                  {formErrors.cost ? <p className="text-xs text-[var(--danger)]">{formErrors.cost}</p> : null}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Station</Label>
                  <Input value={formState.station} onChange={(event) => setFormState((current) => ({ ...current, station: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formState.date} onChange={(event) => setFormState((current) => ({ ...current, date: event.target.value }))} />
                  {formErrors.date ? <p className="text-xs text-[var(--danger)]">{formErrors.date}</p> : null}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Odometer (km)</Label>
                <Input type="number" value={formState.odometer_at} onChange={(event) => setFormState((current) => ({ ...current, odometer_at: event.target.value }))} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialogs}>Cancel</Button>
              <Button type="submit" disabled={pending}>{pending ? "Saving..." : isEditOpen ? "Save Changes" : "Log Fuel"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Fuel Log Details</DialogTitle>
            <DialogDescription>Recent fueling details for the selected vehicle.</DialogDescription>
          </DialogHeader>
          {selectedLog ? (
            <div className="space-y-4 py-4 text-sm">
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-[var(--muted-fg)] text-xs uppercase tracking-wide">Vehicle</p>
                <p className="mt-1 font-medium">{selectedLog.vehicle}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><span className="text-[var(--muted-fg)]">Liters</span><p className="font-medium">{selectedLog.liters} L</p></div>
                <div><span className="text-[var(--muted-fg)]">Cost</span><p className="font-medium">{formatCurrency(selectedLog.cost)}</p></div>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-[var(--muted-fg)] text-xs uppercase tracking-wide">Station</p>
                <p className="mt-1 font-medium">{selectedLog.station ?? "—"}</p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
