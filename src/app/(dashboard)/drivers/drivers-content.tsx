"use client";

import React, { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Users,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Download,
  Shield,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CarFront,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/shared/stat-card";
import { getInitials } from "@/lib/utils";
import { assignVehicleToDriver, createDriver, deleteDriver, updateDriver, type DriverActionState } from "./actions";

export interface DriverRow {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  license_number: string;
  license_category: string;
  license_expiry: string;
  safety_score: number;
  status: string;
  total_trips: number;
  notes?: string | null;
  assigned_vehicle?: string | null;
}

interface DriversContentProps {
  drivers: DriverRow[];
  vehicles: Array<{ id: string; reg_number: string }>;
}

interface DriverFormState {
  name: string;
  email: string;
  phone: string;
  license_number: string;
  license_category: string;
  license_expiry: string;
  safety_score: string;
  status: string;
  notes: string;
}

const emptyFormState: DriverFormState = {
  name: "",
  email: "",
  phone: "",
  license_number: "",
  license_category: "LMV",
  license_expiry: "",
  safety_score: "100",
  status: "Available",
  notes: "",
};

const emptyActionState: DriverActionState = { success: false, message: "" };

export function DriversContent({ drivers, vehicles }: DriversContentProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<DriverRow | null>(null);
  const [formState, setFormState] = useState<DriverFormState>(emptyFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [assignedVehicle, setAssignedVehicle] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) => {
      const matchSearch =
        driver.name.toLowerCase().includes(search.toLowerCase()) ||
        driver.license_number.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || driver.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [drivers, search, statusFilter]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredDrivers.length / pageSize));
  const paginatedDrivers = filteredDrivers.slice((page - 1) * pageSize, page * pageSize);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 80) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const isLicenseExpiring = (expiry: string) => {
    const days = Math.ceil((new Date(expiry).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days <= 30;
  };

  const resetForm = () => {
    setFormState(emptyFormState);
    setFormErrors({});
    setAssignedVehicle("");
  };

  const openCreate = () => {
    resetForm();
    setSelectedDriver(null);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    setIsAssignOpen(false);
    setIsAddOpen(true);
  };

  const openEdit = (driver: DriverRow) => {
    setSelectedDriver(driver);
    setFormState({
      name: driver.name,
      email: driver.email ?? "",
      phone: driver.phone ?? "",
      license_number: driver.license_number,
      license_category: driver.license_category,
      license_expiry: driver.license_expiry,
      safety_score: String(driver.safety_score),
      status: driver.status,
      notes: driver.notes ?? "",
    });
    setFormErrors({});
    setAssignedVehicle(driver.assigned_vehicle ?? "");
    setIsAddOpen(false);
    setIsDetailsOpen(false);
    setIsAssignOpen(false);
    setIsEditOpen(true);
  };

  const openDetails = (driver: DriverRow) => {
    setSelectedDriver(driver);
    setIsAddOpen(false);
    setIsEditOpen(false);
    setIsAssignOpen(false);
    setIsDetailsOpen(true);
  };

  const openAssign = (driver: DriverRow) => {
    setSelectedDriver(driver);
    setAssignedVehicle(driver.assigned_vehicle ?? "");
    setIsAddOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    setIsAssignOpen(true);
  };

  const closeDialogs = () => {
    setIsAddOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    setIsAssignOpen(false);
    resetForm();
    setSelectedDriver(null);
  };

  const submitDriver = async (mode: "create" | "edit", event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("name", formState.name);
    formData.set("email", formState.email);
    formData.set("phone", formState.phone);
    formData.set("license_number", formState.license_number);
    formData.set("license_category", formState.license_category);
    formData.set("license_expiry", formState.license_expiry);
    formData.set("safety_score", formState.safety_score);
    formData.set("status", formState.status);
    formData.set("notes", formState.notes);
    if (selectedDriver?.id) formData.set("driver_id", selectedDriver.id);
    if (assignedVehicle) formData.set("assigned_vehicle", assignedVehicle);

    startTransition(async () => {
      const action = mode === "create" ? createDriver : updateDriver;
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

  const handleDelete = (driverId: string) => {
    const formData = new FormData();
    formData.set("driver_id", driverId);
    startTransition(async () => {
      const result = await deleteDriver(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleAssign = () => {
    if (!selectedDriver?.id) return;
    const formData = new FormData();
    formData.set("driver_id", selectedDriver.id);
    formData.set("assigned_vehicle", assignedVehicle);
    startTransition(async () => {
      const result = await assignVehicleToDriver(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        closeDialogs();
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
            Driver Management
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">Manage drivers, track licenses, and monitor safety scores.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add Driver
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Drivers" value={drivers.length} icon={Users} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Available" value={drivers.filter((driver) => driver.status === "Available").length} icon={Users} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="On Trip" value={drivers.filter((driver) => driver.status === "On Trip").length} icon={Users} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
        <StatCard title="Avg Safety Score" value={Math.round(drivers.reduce((total, driver) => total + driver.safety_score, 0) / Math.max(1, drivers.length))} icon={Shield} iconColor="text-teal-600 dark:text-teal-400" glowClass="stat-glow-teal" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search drivers..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="pl-9" />
            </div>
            <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setPage(1); }}>
              <SelectTrigger className="w-[140px] h-9 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="On Trip">On Trip</SelectItem>
                <SelectItem value="Off Duty">Off Duty</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {drivers.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No drivers are registered yet.</div>
          ) : filteredDrivers.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No drivers match the current filters.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Driver</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">License</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Expiry</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Safety</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Trips</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Status</th>
                      <th className="text-right font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedDrivers.map((driver, index) => (
                      <motion.tr key={driver.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarFallback className="text-xs bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white">
                                {getInitials(driver.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{driver.name}</p>
                              <p className="text-xs text-[var(--muted-fg)]">{driver.email ?? "No email"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <div>
                            <p className="font-mono text-xs">{driver.license_number}</p>
                            <p className="text-[10px] text-[var(--muted-fg)]">{driver.license_category}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs">{new Date(driver.license_expiry).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                            {isLicenseExpiring(driver.license_expiry) && <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold ${getScoreColor(driver.safety_score)}`}>{driver.safety_score}</span>
                            <Progress value={driver.safety_score} className="w-16 h-1.5" />
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-xs">{driver.total_trips}</span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={driver.status === "Available" ? "success" : driver.status === "On Trip" ? "info" : driver.status === "Suspended" ? "danger" : "secondary"} className="text-[10px]">
                            {driver.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon-sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openDetails(driver)}>
                                <Eye className="h-4 w-4" /> View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openEdit(driver)}>
                                <Edit className="h-4 w-4" /> Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openAssign(driver)}>
                                <CarFront className="h-4 w-4" /> Assign Vehicle
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]" onSelect={() => handleDelete(driver.id)}>
                                <Trash2 className="h-4 w-4" /> Remove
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
                <p className="text-xs text-[var(--muted-fg)]">Showing {paginatedDrivers.length} of {filteredDrivers.length} drivers</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">
                    {page}
                  </Button>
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
            <DialogTitle>{isEditOpen ? "Edit Driver" : "Add New Driver"}</DialogTitle>
            <DialogDescription>{isEditOpen ? "Update the driver details below." : "Register a new driver to your fleet."}</DialogDescription>
          </DialogHeader>
          <form onSubmit={(event) => void submitDriver(isEditOpen ? "edit" : "create", event)}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="driver-name">Full Name</Label>
                  <Input id="driver-name" value={formState.name} onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))} />
                  {formErrors.name ? <p className="text-xs text-[var(--danger)]">{formErrors.name}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driver-email">Email</Label>
                  <Input id="driver-email" type="email" value={formState.email} onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="driver-phone">Phone Number</Label>
                  <Input id="driver-phone" value={formState.phone} onChange={(event) => setFormState((current) => ({ ...current, phone: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driver-license">License Number</Label>
                  <Input id="driver-license" value={formState.license_number} onChange={(event) => setFormState((current) => ({ ...current, license_number: event.target.value }))} />
                  {formErrors.license_number ? <p className="text-xs text-[var(--danger)]">{formErrors.license_number}</p> : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="driver-category">License Category</Label>
                  <Select value={formState.license_category} onValueChange={(value) => setFormState((current) => ({ ...current, license_category: value }))}>
                    <SelectTrigger id="driver-category">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LMV">LMV</SelectItem>
                      <SelectItem value="HMV">HMV</SelectItem>
                      <SelectItem value="HTV">HTV</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.license_category ? <p className="text-xs text-[var(--danger)]">{formErrors.license_category}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driver-expiry">License Expiry</Label>
                  <Input id="driver-expiry" type="date" value={formState.license_expiry} onChange={(event) => setFormState((current) => ({ ...current, license_expiry: event.target.value }))} />
                  {formErrors.license_expiry ? <p className="text-xs text-[var(--danger)]">{formErrors.license_expiry}</p> : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="driver-score">Safety Score</Label>
                  <Input id="driver-score" type="number" min="0" max="100" value={formState.safety_score} onChange={(event) => setFormState((current) => ({ ...current, safety_score: event.target.value }))} />
                  {formErrors.safety_score ? <p className="text-xs text-[var(--danger)]">{formErrors.safety_score}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driver-status">Status</Label>
                  <Select value={formState.status} onValueChange={(value) => setFormState((current) => ({ ...current, status: value }))}>
                    <SelectTrigger id="driver-status">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Available">Available</SelectItem>
                      <SelectItem value="On Trip">On Trip</SelectItem>
                      <SelectItem value="Off Duty">Off Duty</SelectItem>
                      <SelectItem value="Suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver-notes">Notes</Label>
                <Input id="driver-notes" value={formState.notes} onChange={(event) => setFormState((current) => ({ ...current, notes: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver-vehicle">Assign Vehicle (optional)</Label>
                <Select value={assignedVehicle} onValueChange={setAssignedVehicle}>
                  <SelectTrigger id="driver-vehicle">
                    <SelectValue placeholder="Choose vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.reg_number}>{vehicle.reg_number}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialogs}>Cancel</Button>
              <Button type="submit" disabled={pending}>{pending ? "Saving..." : isEditOpen ? "Update Driver" : "Add Driver"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>{selectedDriver?.name ?? "Driver"}</DialogTitle>
            <DialogDescription>Current license, status, and assignment details.</DialogDescription>
          </DialogHeader>
          {selectedDriver ? (
            <div className="space-y-4 py-4 text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <div><span className="text-[var(--muted-fg)]">Email</span><p className="font-medium">{selectedDriver.email ?? "—"}</p></div>
                <div><span className="text-[var(--muted-fg)]">Phone</span><p className="font-medium">{selectedDriver.phone ?? "—"}</p></div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><span className="text-[var(--muted-fg)]">License</span><p className="font-medium">{selectedDriver.license_number}</p></div>
                <div><span className="text-[var(--muted-fg)]">Category</span><p className="font-medium">{selectedDriver.license_category}</p></div>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-xs uppercase tracking-wide text-[var(--muted-fg)]">Assigned vehicle</p>
                <p className="mt-1 font-medium">{selectedDriver.assigned_vehicle ?? "No vehicle assigned"}</p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={isAssignOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Assign Vehicle</DialogTitle>
            <DialogDescription>Link a vehicle to the selected driver.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="assign-vehicle">Vehicle</Label>
              <Select value={assignedVehicle} onValueChange={setAssignedVehicle}>
                <SelectTrigger id="assign-vehicle">
                  <SelectValue placeholder="Choose vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.reg_number}>{vehicle.reg_number}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={closeDialogs}>Cancel</Button>
            <Button onClick={handleAssign} disabled={pending}>{pending ? "Saving..." : "Assign"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
