"use client";

import React, { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Truck,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatCard } from "@/components/shared/stat-card";
import { getVehicleTypeIcon } from "@/lib/utils";
import { createVehicle, deleteVehicle, updateVehicle, type FleetActionState } from "./actions";

export interface FleetVehicle {
  id: string;
  reg_number: string;
  name: string;
  model?: string | null;
  type: string;
  max_load_capacity: number;
  odometer: number;
  acquisition_cost: number;
  status: string;
  year?: number | null;
  notes?: string | null;
}

interface FleetContentProps {
  vehicles: FleetVehicle[];
}

interface VehicleFormState {
  reg_number: string;
  name: string;
  type: string;
  max_load_capacity: string;
  odometer: string;
  acquisition_cost: string;
  year: string;
  notes: string;
  status: string;
}

const emptyFormState: VehicleFormState = {
  reg_number: "",
  name: "",
  type: "Truck",
  max_load_capacity: "",
  odometer: "",
  acquisition_cost: "",
  year: "",
  notes: "",
  status: "Available",
};

const emptyActionState: FleetActionState = {
  success: false,
  message: "",
};

export function FleetContent({ vehicles }: FleetContentProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);
  const [formState, setFormState] = useState<VehicleFormState>(emptyFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.reg_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || vehicle.status === statusFilter;
      const matchesType = typeFilter === "all" || vehicle.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [vehicles, searchQuery, statusFilter, typeFilter]);

  const statusCounts = {
    Available: vehicles.filter((vehicle) => vehicle.status === "Available").length,
    "On Trip": vehicles.filter((vehicle) => vehicle.status === "On Trip").length,
    "In Shop": vehicles.filter((vehicle) => vehicle.status === "In Shop").length,
    Retired: vehicles.filter((vehicle) => vehicle.status === "Retired").length,
  };

  const resetForm = () => {
    setFormState(emptyFormState);
    setFormErrors({});
  };

  const openCreateDialog = () => {
    resetForm();
    setSelectedVehicle(null);
    setIsEditDialogOpen(false);
    setIsDetailsDialogOpen(false);
    setIsAddDialogOpen(true);
  };

  const openEditDialog = (vehicle: FleetVehicle) => {
    setSelectedVehicle(vehicle);
    setFormState({
      reg_number: vehicle.reg_number,
      name: vehicle.name,
      type: vehicle.type,
      max_load_capacity: String(vehicle.max_load_capacity ?? ""),
      odometer: String(vehicle.odometer ?? ""),
      acquisition_cost: String(vehicle.acquisition_cost ?? ""),
      year: vehicle.year ? String(vehicle.year) : "",
      notes: vehicle.notes ?? "",
      status: vehicle.status,
    });
    setFormErrors({});
    setIsAddDialogOpen(false);
    setIsDetailsDialogOpen(false);
    setIsEditDialogOpen(true);
  };

  const openDetailsDialog = (vehicle: FleetVehicle) => {
    setSelectedVehicle(vehicle);
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setIsDetailsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setIsDetailsDialogOpen(false);
    resetForm();
    setSelectedVehicle(null);
  };

  const submitVehicle = async (mode: "create" | "edit", event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("reg_number", formState.reg_number);
    formData.set("name", formState.name);
    formData.set("type", formState.type);
    formData.set("max_load_capacity", formState.max_load_capacity);
    formData.set("odometer", formState.odometer);
    formData.set("acquisition_cost", formState.acquisition_cost);
    formData.set("year", formState.year);
    formData.set("notes", formState.notes);
    formData.set("status", formState.status);

    if (selectedVehicle?.id) {
      formData.set("vehicle_id", selectedVehicle.id);
    }

    startTransition(async () => {
      const action = mode === "create" ? createVehicle : updateVehicle;
      const result = await action(emptyActionState, formData);

      if (result.success) {
        toast.success(result.message);
        closeDialog();
        router.refresh();
      } else {
        setFormErrors(result.errors ?? {});
        toast.error(result.message);
      }
    });
  };

  const handleDelete = (vehicleId: string) => {
    const formData = new FormData();
    formData.set("vehicle_id", vehicleId);

    startTransition(async () => {
      const result = await deleteVehicle(emptyActionState, formData);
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
            Fleet Management
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">
            Manage your vehicles, track status, and monitor utilization.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreateDialog}>
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Vehicles" value={vehicles.length} icon={Truck} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Available" value={statusCounts.Available} change={`${Math.round((statusCounts.Available / Math.max(1, vehicles.length)) * 100)}% of fleet`} changeType="positive" icon={Truck} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="On Trip" value={statusCounts["On Trip"]} icon={Truck} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
        <StatCard title="In Maintenance" value={statusCounts["In Shop"]} icon={Truck} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search vehicles..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="pl-9" />
            </div>
            <div className="flex items-center gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] h-9 text-xs">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="On Trip">On Trip</SelectItem>
                  <SelectItem value="In Shop">In Shop</SelectItem>
                  <SelectItem value="Retired">Retired</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[130px] h-9 text-xs">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Truck">Truck</SelectItem>
                  <SelectItem value="Van">Van</SelectItem>
                  <SelectItem value="Pickup">Pickup</SelectItem>
                  <SelectItem value="Trailer">Trailer</SelectItem>
                  <SelectItem value="Bus">Bus</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {vehicles.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">
              No vehicles are available yet. Add your first vehicle to get started.
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">
              No vehicles match the current filters.
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Vehicle</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">Type</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Capacity</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Odometer</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Status</th>
                      <th className="text-right font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVehicles.map((vehicle, index) => (
                      <motion.tr
                        key={vehicle.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="border-b border-[var(--border-color)] last:border-0 table-row-hover"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--muted)] text-lg">
                              {getVehicleTypeIcon(vehicle.type)}
                            </div>
                            <div>
                              <p className="font-medium">{vehicle.reg_number}</p>
                              <p className="text-xs text-[var(--muted-fg)]">{vehicle.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <Badge variant="secondary" className="text-[10px]">{vehicle.type}</Badge>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-xs">{vehicle.max_load_capacity.toLocaleString()} kg</span>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-xs text-[var(--muted-fg)]">{vehicle.odometer.toLocaleString()} km</span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={
                              vehicle.status === "Available"
                                ? "success"
                                : vehicle.status === "On Trip"
                                  ? "info"
                                  : vehicle.status === "In Shop"
                                    ? "warning"
                                    : "secondary"
                            }
                            className="text-[10px]"
                          >
                            {vehicle.status}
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
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openDetailsDialog(vehicle)}>
                                <Eye className="h-4 w-4" /> View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openEditDialog(vehicle)}>
                                <Edit className="h-4 w-4" /> Edit
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]" onSelect={() => handleDelete(vehicle.id)}>
                                <Trash2 className="h-4 w-4" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--border-color)] px-6 py-4">
                <p className="text-xs text-[var(--muted-fg)]">
                  Showing {filteredVehicles.length} of {vehicles.length} vehicles
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm" disabled>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">
                    1
                  </Button>
                  <Button variant="outline" size="icon-sm" disabled>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          closeDialog();
        }
      }}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>{isEditDialogOpen ? "Edit Vehicle" : "Add New Vehicle"}</DialogTitle>
            <DialogDescription>
              {isEditDialogOpen ? "Update the vehicle details below." : "Add a new vehicle to your fleet registry."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(event) => void submitVehicle(isEditDialogOpen ? "edit" : "create", event)}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg_number">Registration Number</Label>
                  <Input
                    id="reg_number"
                    placeholder="e.g., TRK-016"
                    value={formState.reg_number}
                    onChange={(event) => setFormState((current) => ({ ...current, reg_number: event.target.value }))}
                  />
                  {formErrors.reg_number ? <p className="text-xs text-[var(--danger)]">{formErrors.reg_number}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="v_type">Vehicle Type</Label>
                  <Select value={formState.type} onValueChange={(value) => setFormState((current) => ({ ...current, type: value }))}>
                    <SelectTrigger id="v_type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Truck">Truck</SelectItem>
                      <SelectItem value="Van">Van</SelectItem>
                      <SelectItem value="Pickup">Pickup</SelectItem>
                      <SelectItem value="Trailer">Trailer</SelectItem>
                      <SelectItem value="Bus">Bus</SelectItem>
                      <SelectItem value="Car">Car</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.type ? <p className="text-xs text-[var(--danger)]">{formErrors.type}</p> : null}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="v_name">Vehicle Name / Model</Label>
                <Input
                  id="v_name"
                  placeholder="e.g., Freightliner Cascadia 2024"
                  value={formState.name}
                  onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
                />
                {formErrors.name ? <p className="text-xs text-[var(--danger)]">{formErrors.name}</p> : null}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="capacity">Max Load Capacity (kg)</Label>
                  <Input
                    id="capacity"
                    type="number"
                    placeholder="e.g., 22000"
                    value={formState.max_load_capacity}
                    onChange={(event) => setFormState((current) => ({ ...current, max_load_capacity: event.target.value }))}
                  />
                  {formErrors.max_load_capacity ? <p className="text-xs text-[var(--danger)]">{formErrors.max_load_capacity}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">Acquisition Cost ($)</Label>
                  <Input
                    id="cost"
                    type="number"
                    placeholder="e.g., 145000"
                    value={formState.acquisition_cost}
                    onChange={(event) => setFormState((current) => ({ ...current, acquisition_cost: event.target.value }))}
                  />
                  {formErrors.acquisition_cost ? <p className="text-xs text-[var(--danger)]">{formErrors.acquisition_cost}</p> : null}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="odometer">Odometer (km)</Label>
                  <Input
                    id="odometer"
                    type="number"
                    placeholder="e.g., 125000"
                    value={formState.odometer}
                    onChange={(event) => setFormState((current) => ({ ...current, odometer: event.target.value }))}
                  />
                  {formErrors.odometer ? <p className="text-xs text-[var(--danger)]">{formErrors.odometer}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Input
                    id="year"
                    type="number"
                    placeholder="e.g., 2024"
                    value={formState.year}
                    onChange={(event) => setFormState((current) => ({ ...current, year: event.target.value }))}
                  />
                  {formErrors.year ? <p className="text-xs text-[var(--danger)]">{formErrors.year}</p> : null}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="v_notes">Notes</Label>
                <Textarea
                  id="v_notes"
                  placeholder="Optional notes about this vehicle..."
                  value={formState.notes}
                  onChange={(event) => setFormState((current) => ({ ...current, notes: event.target.value }))}
                />
              </div>
              <input type="hidden" name="status" value={formState.status} />
              {selectedVehicle?.id ? <input type="hidden" name="vehicle_id" value={selectedVehicle.id} /> : null}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                Cancel
              </Button>
              <Button type="submit" disabled={pending}>
                {pending ? "Saving..." : isEditDialogOpen ? "Save Changes" : "Add Vehicle"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsDialogOpen} onOpenChange={(open) => {
        if (!open) {
          closeDialog();
        }
      }}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Vehicle Details</DialogTitle>
            <DialogDescription>Read-only overview of the selected vehicle.</DialogDescription>
          </DialogHeader>
          {selectedVehicle ? (
            <div className="grid gap-4 py-2 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Registration</p>
                  <p className="font-medium">{selectedVehicle.reg_number}</p>
                </div>
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Status</p>
                  <Badge variant={selectedVehicle.status === "Available" ? "success" : selectedVehicle.status === "On Trip" ? "info" : selectedVehicle.status === "In Shop" ? "warning" : "secondary"} className="text-[10px]">
                    {selectedVehicle.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Vehicle</p>
                  <p className="font-medium">{selectedVehicle.name}</p>
                </div>
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Type</p>
                  <p className="font-medium">{selectedVehicle.type}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Capacity</p>
                  <p className="font-medium">{selectedVehicle.max_load_capacity.toLocaleString()} kg</p>
                </div>
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Odometer</p>
                  <p className="font-medium">{selectedVehicle.odometer.toLocaleString()} km</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Acquisition Cost</p>
                  <p className="font-medium">${selectedVehicle.acquisition_cost.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[var(--muted-fg)] text-xs">Year</p>
                  <p className="font-medium">{selectedVehicle.year ?? "—"}</p>
                </div>
              </div>
              <div>
                <p className="text-[var(--muted-fg)] text-xs">Notes</p>
                <p className="font-medium">{selectedVehicle.notes || "No notes available."}</p>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button type="button" onClick={closeDialog}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
