"use client";

import React, { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Wrench, Plus, Search, MoreHorizontal, Eye, CheckCircle2, Clock, AlertTriangle, Download, ChevronLeft, ChevronRight, Edit } from "lucide-react";
import { toast, Toaster } from "sonner";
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
import { completeMaintenance, createMaintenance, deleteMaintenance, updateMaintenance, type MaintenanceActionState } from "./actions";

export interface MaintenanceLogRow {
  id: string;
  vehicle: string;
  type: string;
  description: string;
  cost: number;
  vendor?: string | null;
  opened_at: string;
  closed_at?: string | null;
  is_active: boolean;
  notes?: string | null;
}

interface MaintenanceContentProps {
  maintenanceLogs: MaintenanceLogRow[];
  vehicles: Array<{ id: string; reg_number: string }>;
}

interface MaintenanceFormState {
  vehicle_id: string;
  type: string;
  description: string;
  cost: string;
  vendor: string;
  notes: string;
}

const emptyFormState: MaintenanceFormState = {
  vehicle_id: "",
  type: "Routine",
  description: "",
  cost: "",
  vendor: "",
  notes: "",
};

const emptyActionState: MaintenanceActionState = { success: false, message: "" };

export function MaintenanceContent({ maintenanceLogs, vehicles }: MaintenanceContentProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<MaintenanceLogRow | null>(null);
  const [formState, setFormState] = useState<MaintenanceFormState>(emptyFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const filteredLogs = useMemo(() => maintenanceLogs.filter((maintenanceLog) => {
    const matchSearch = maintenanceLog.vehicle.toLowerCase().includes(search.toLowerCase()) || maintenanceLog.description.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || maintenanceLog.type === typeFilter;
    return matchSearch && matchType;
  }), [maintenanceLogs, search, typeFilter]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const paginatedLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);

  const totalCost = maintenanceLogs.reduce((total, maintenanceLog) => total + maintenanceLog.cost, 0);
  const activeCount = maintenanceLogs.filter((maintenanceLog) => maintenanceLog.is_active).length;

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

  const openEdit = (maintenanceLog: MaintenanceLogRow) => {
    setSelectedLog(maintenanceLog);
    setFormState({
      vehicle_id: vehicles.find((vehicle) => vehicle.reg_number === maintenanceLog.vehicle)?.id ?? "",
      type: maintenanceLog.type,
      description: maintenanceLog.description,
      cost: String(maintenanceLog.cost),
      vendor: maintenanceLog.vendor ?? "",
      notes: maintenanceLog.notes ?? "",
    });
    setFormErrors({});
    setIsAddOpen(false);
    setIsDetailsOpen(false);
    setIsEditOpen(true);
  };

  const openDetails = (maintenanceLog: MaintenanceLogRow) => {
    setSelectedLog(maintenanceLog);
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

  const submitMaintenance = async (mode: "create" | "edit", event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("vehicle_id", formState.vehicle_id);
    formData.set("type", formState.type);
    formData.set("description", formState.description);
    formData.set("cost", formState.cost);
    formData.set("vendor", formState.vendor);
    formData.set("notes", formState.notes);
    if (selectedLog?.id) formData.set("maintenance_id", selectedLog.id);
    startTransition(async () => {
      const action = mode === "create" ? createMaintenance : updateMaintenance;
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

  const handleComplete = (maintenanceId: string) => {
    const formData = new FormData();
    formData.set("maintenance_id", maintenanceId);
    startTransition(async () => {
      const result = await completeMaintenance(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleDelete = (maintenanceId: string) => {
    const formData = new FormData();
    formData.set("maintenance_id", maintenanceId);
    startTransition(async () => {
      const result = await deleteMaintenance(emptyActionState, formData);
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
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Maintenance
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">Track maintenance records, costs, and vehicle health.</p>
        </div>
        <Button size="sm" className="gap-1.5" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Log Maintenance
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Repairs" value={activeCount} icon={Wrench} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Completed" value={maintenanceLogs.length - activeCount} change="This month" changeType="neutral" icon={CheckCircle2} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Total Cost" value={formatCurrency(totalCost)} change="Live data" changeType="positive" icon={Wrench} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Avg Cost/Job" value={formatCurrency(Math.round(totalCost / Math.max(1, maintenanceLogs.length)))} icon={Wrench} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search maintenance..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="pl-9" />
            </div>
            <Select value={typeFilter} onValueChange={(value) => { setTypeFilter(value); setPage(1); }}>
              <SelectTrigger className="w-[140px] h-9 text-xs">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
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
          {maintenanceLogs.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No maintenance logs have been recorded yet.</div>
          ) : filteredLogs.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No maintenance logs match the current filters.</div>
          ) : (
            <>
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
                    {paginatedLogs.map((maintenanceLog, index) => (
                      <motion.tr key={maintenanceLog.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                        <td className="px-6 py-4">
                          <Badge variant="secondary" className="font-mono text-[10px]">{maintenanceLog.vehicle}</Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={maintenanceLog.type === "Emergency" ? "danger" : maintenanceLog.type === "Repair" ? "warning" : maintenanceLog.type === "Inspection" ? "info" : "secondary"} className="text-[10px]">
                            {maintenanceLog.type}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className="text-xs line-clamp-1 max-w-[250px]">{maintenanceLog.description}</span>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-xs text-[var(--muted-fg)]">{maintenanceLog.vendor ?? "—"}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-medium">{formatCurrency(maintenanceLog.cost)}</span>
                        </td>
                        <td className="px-6 py-4">
                          {maintenanceLog.is_active ? (
                            <Badge variant="warning" className="text-[10px] gap-1">
                              <Clock className="h-3 w-3" />
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="success" className="text-[10px] gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Closed
                            </Badge>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon-sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openDetails(maintenanceLog)}>
                                <Eye className="h-4 w-4" />View Details
                              </DropdownMenuItem>
                              {maintenanceLog.is_active && (
                                <DropdownMenuItem className="cursor-pointer gap-2 text-emerald-600" onSelect={() => handleComplete(maintenanceLog.id)}>
                                  <CheckCircle2 className="h-4 w-4" />Close Maintenance
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openEdit(maintenanceLog)}>
                                <Edit className="h-4 w-4" />Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]" onSelect={() => handleDelete(maintenanceLog.id)}>
                                <AlertTriangle className="h-4 w-4" />Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-3 border-t border-[var(--border-color)] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[var(--muted-fg)]">Showing {paginatedLogs.length} of {filteredLogs.length} logs</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">{page}</Button>
                  <Button variant="outline" size="icon-sm" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={isAddOpen || isEditOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>{isEditOpen ? "Edit Maintenance" : "Log Maintenance"}</DialogTitle>
            <DialogDescription>Track maintenance activity and keep the fleet dispatch-ready.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(event) => void submitMaintenance(isEditOpen ? "edit" : "create", event)}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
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
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={formState.type} onValueChange={(value) => setFormState((current) => ({ ...current, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Routine">Routine</SelectItem>
                      <SelectItem value="Repair">Repair</SelectItem>
                      <SelectItem value="Inspection">Inspection</SelectItem>
                      <SelectItem value="Emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.type ? <p className="text-xs text-[var(--danger)]">{formErrors.type}</p> : null}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formState.description} onChange={(event) => setFormState((current) => ({ ...current, description: event.target.value }))} />
                {formErrors.description ? <p className="text-xs text-[var(--danger)]">{formErrors.description}</p> : null}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Estimated Cost ($)</Label>
                  <Input type="number" value={formState.cost} onChange={(event) => setFormState((current) => ({ ...current, cost: event.target.value }))} />
                  {formErrors.cost ? <p className="text-xs text-[var(--danger)]">{formErrors.cost}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label>Vendor</Label>
                  <Input value={formState.vendor} onChange={(event) => setFormState((current) => ({ ...current, vendor: event.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Input value={formState.notes} onChange={(event) => setFormState((current) => ({ ...current, notes: event.target.value }))} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialogs}>Cancel</Button>
              <Button type="submit" disabled={pending}>{pending ? "Saving..." : isEditOpen ? "Save Changes" : "Open Maintenance"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Maintenance Details</DialogTitle>
            <DialogDescription>Operational summary for the selected maintenance entry.</DialogDescription>
          </DialogHeader>
          {selectedLog ? (
            <div className="space-y-4 py-4 text-sm">
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-[var(--muted-fg)] text-xs uppercase tracking-wide">Vehicle</p>
                <p className="mt-1 font-medium">{selectedLog.vehicle}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><span className="text-[var(--muted-fg)]">Type</span><p className="font-medium">{selectedLog.type}</p></div>
                <div><span className="text-[var(--muted-fg)]">Cost</span><p className="font-medium">{formatCurrency(selectedLog.cost)}</p></div>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-[var(--muted-fg)] text-xs uppercase tracking-wide">Description</p>
                <p className="mt-1 font-medium">{selectedLog.description}</p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
