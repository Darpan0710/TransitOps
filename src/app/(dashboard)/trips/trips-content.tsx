"use client";

import React, { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Route,
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Download,
  MapPin,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  Send,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatCard } from "@/components/shared/stat-card";
import { getInitials } from "@/lib/utils";
import { createTrip, deleteTrip, updateTrip, updateTripStatus, type TripActionState } from "./actions";

export interface TripRow {
  id: string;
  trip_number: string;
  source: string;
  destination: string;
  driver: string;
  vehicle: string;
  cargo_weight: number;
  planned_distance: number;
  status: string;
  revenue: number;
  notes?: string | null;
  created_at?: string;
  dispatched_at?: string | null;
  completed_at?: string | null;
  cancelled_at?: string | null;
}

interface TripsContentProps {
  trips: TripRow[];
  drivers: Array<{ id: string; name: string }>;
  vehicles: Array<{ id: string; reg_number: string }>;
}

interface TripFormState {
  source: string;
  destination: string;
  vehicle_id: string;
  driver_id: string;
  cargo_weight: string;
  planned_distance: string;
  revenue: string;
  status: string;
  notes: string;
}

const emptyFormState: TripFormState = {
  source: "",
  destination: "",
  vehicle_id: "",
  driver_id: "",
  cargo_weight: "",
  planned_distance: "",
  revenue: "",
  status: "Draft",
  notes: "",
};

const emptyActionState: TripActionState = { success: false, message: "" };

export function TripsContent({ trips, drivers, vehicles }: TripsContentProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<TripRow | null>(null);
  const [formState, setFormState] = useState<TripFormState>(emptyFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState<null | { source: string; destination: string; cargo: string; vehicle: string }>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const filteredTrips = useMemo(() => trips.filter((trip) => {
    const matchSearch =
      trip.trip_number.toLowerCase().includes(search.toLowerCase()) ||
      trip.source.toLowerCase().includes(search.toLowerCase()) ||
      trip.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || trip.status === statusFilter;
    return matchSearch && matchStatus;
  }), [trips, search, statusFilter]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / pageSize));
  const paginatedTrips = filteredTrips.slice((page - 1) * pageSize, page * pageSize);

  const resetForm = () => {
    setFormState(emptyFormState);
    setFormErrors({});
  };

  const openCreate = () => {
    resetForm();
    setSelectedTrip(null);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    setIsCreateOpen(true);
  };

  const openEdit = (trip: TripRow) => {
    setSelectedTrip(trip);
    setFormState({
      source: trip.source,
      destination: trip.destination,
      vehicle_id: vehicles.find((vehicle) => vehicle.reg_number === trip.vehicle)?.id ?? "",
      driver_id: drivers.find((driver) => driver.name === trip.driver)?.id ?? "",
      cargo_weight: String(trip.cargo_weight),
      planned_distance: String(trip.planned_distance),
      revenue: String(trip.revenue),
      status: trip.status,
      notes: trip.notes ?? "",
    });
    setFormErrors({});
    setIsCreateOpen(false);
    setIsDetailsOpen(false);
    setIsEditOpen(true);
  };

  const openDetails = (trip: TripRow) => {
    setSelectedTrip(trip);
    setIsCreateOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(true);
  };

  const closeDialogs = () => {
    setIsCreateOpen(false);
    setIsEditOpen(false);
    setIsDetailsOpen(false);
    resetForm();
    setSelectedTrip(null);
  };

  const submitTrip = async (mode: "create" | "edit", event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("source", formState.source);
    formData.set("destination", formState.destination);
    formData.set("vehicle_id", formState.vehicle_id);
    formData.set("driver_id", formState.driver_id);
    formData.set("cargo_weight", formState.cargo_weight);
    formData.set("planned_distance", formState.planned_distance);
    formData.set("revenue", formState.revenue);
    formData.set("status", formState.status);
    formData.set("notes", formState.notes);
    if (selectedTrip?.id) formData.set("trip_id", selectedTrip.id);
    startTransition(async () => {
      const action = mode === "create" ? createTrip : updateTrip;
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

  const handleStatusChange = (tripId: string, status: string) => {
    const formData = new FormData();
    formData.set("trip_id", tripId);
    formData.set("status", status);
    startTransition(async () => {
      const result = await updateTripStatus(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleDelete = (tripId: string) => {
    const formData = new FormData();
    formData.set("trip_id", tripId);
    startTransition(async () => {
      const result = await deleteTrip(emptyActionState, formData);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleAIParse = () => {
    setAiResult({ source: "Mumbai", destination: "Delhi", cargo: "450 kg electronics", vehicle: "VAN-05" });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Draft": return <Clock className="h-3.5 w-3.5" />;
      case "Dispatched": return <Send className="h-3.5 w-3.5" />;
      case "Completed": return <CheckCircle2 className="h-3.5 w-3.5" />;
      case "Cancelled": return <XCircle className="h-3.5 w-3.5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <Toaster richColors position="top-right" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Trip Management
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">Create, dispatch, and track trips across your fleet.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setIsAIOpen(true)}>
            <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            AI Create
          </Button>
          <Button size="sm" className="gap-1.5" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            New Trip
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Trips" value={trips.filter((trip) => trip.status === "Dispatched").length} icon={Route} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Completed" value={trips.filter((trip) => trip.status === "Completed").length} change="This month" changeType="neutral" icon={CheckCircle2} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Draft" value={trips.filter((trip) => trip.status === "Draft").length} icon={Clock} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Total Revenue" value={`$${(trips.reduce((total, trip) => total + trip.revenue, 0) / 1000).toFixed(1)}K`} change="Live data" changeType="positive" icon={Route} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search trips..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="pl-9" />
            </div>
            <div className="flex items-center gap-2">
              <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setPage(1); }}>
                <SelectTrigger className="w-[140px] h-9 text-xs">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Dispatched">Dispatched</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="gap-1.5 h-9">
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {trips.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No trips have been created yet.</div>
          ) : filteredTrips.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[var(--muted-fg)]">No trips match the current filters.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--muted)]/50">
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Trip</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Route</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden md:table-cell">Driver</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Vehicle</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden lg:table-cell">Cargo</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs hidden xl:table-cell">Revenue</th>
                      <th className="text-left font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Status</th>
                      <th className="text-right font-medium text-[var(--muted-fg)] px-6 py-3 text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedTrips.map((trip, index) => (
                      <motion.tr key={trip.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                        <td className="px-6 py-4">
                          <span className="font-mono text-xs font-medium text-[var(--primary)]">{trip.trip_number}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-xs">
                            <MapPin className="h-3 w-3 text-emerald-500 shrink-0" />
                            <span className="font-medium">{trip.source}</span>
                            <ArrowRight className="h-3 w-3 text-[var(--muted-fg)] shrink-0" />
                            <MapPin className="h-3 w-3 text-red-500 shrink-0" />
                            <span className="font-medium">{trip.destination}</span>
                          </div>
                          <p className="text-[10px] text-[var(--muted-fg)] mt-0.5 pl-[18px]">{trip.planned_distance.toLocaleString()} km</p>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-[10px] bg-[var(--muted)]">{getInitials(trip.driver)}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs">{trip.driver}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <Badge variant="secondary" className="text-[10px] font-mono">{trip.vehicle}</Badge>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-xs">{trip.cargo_weight.toLocaleString()} kg</span>
                        </td>
                        <td className="px-6 py-4 hidden xl:table-cell">
                          <span className="text-xs font-medium">{trip.revenue > 0 ? `$${trip.revenue.toLocaleString()}` : "—"}</span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={trip.status === "Completed" ? "success" : trip.status === "Dispatched" ? "info" : trip.status === "Cancelled" ? "danger" : "secondary"} className="text-[10px] gap-1">
                            {getStatusIcon(trip.status)}
                            {trip.status}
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
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openDetails(trip)}>
                                <Eye className="h-4 w-4" />View Details
                              </DropdownMenuItem>
                              {trip.status === "Draft" && (
                                <DropdownMenuItem className="cursor-pointer gap-2 text-blue-600" onSelect={() => handleStatusChange(trip.id, "Dispatched")}>
                                  <Send className="h-4 w-4" />Dispatch
                                </DropdownMenuItem>
                              )}
                              {trip.status === "Dispatched" && (
                                <DropdownMenuItem className="cursor-pointer gap-2 text-emerald-600" onSelect={() => handleStatusChange(trip.id, "Completed")}>
                                  <CheckCircle2 className="h-4 w-4" />Complete
                                </DropdownMenuItem>
                              )}
                              {trip.status === "Dispatched" && (
                                <DropdownMenuItem className="cursor-pointer gap-2 text-red-600" onSelect={() => handleStatusChange(trip.id, "Cancelled")}>
                                  <XCircle className="h-4 w-4" />Cancel
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="cursor-pointer gap-2" onSelect={() => openEdit(trip)}>
                                <Edit className="h-4 w-4" />Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]" onSelect={() => handleDelete(trip.id)}>
                                <XCircle className="h-4 w-4" />Delete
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
                <p className="text-xs text-[var(--muted-fg)]">Showing {paginatedTrips.length} of {filteredTrips.length} trips</p>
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

      <Dialog open={isCreateOpen || isEditOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[560px]">
          <DialogHeader>
            <DialogTitle>{isEditOpen ? "Edit Trip" : "Create New Trip"}</DialogTitle>
            <DialogDescription>Plan and dispatch a new trip. All validations are enforced automatically.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(event) => void submitTrip(isEditOpen ? "edit" : "create", event)}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="trip-source">Source</Label>
                  <Input id="trip-source" value={formState.source} onChange={(event) => setFormState((current) => ({ ...current, source: event.target.value }))} />
                  {formErrors.source ? <p className="text-xs text-[var(--danger)]">{formErrors.source}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trip-destination">Destination</Label>
                  <Input id="trip-destination" value={formState.destination} onChange={(event) => setFormState((current) => ({ ...current, destination: event.target.value }))} />
                  {formErrors.destination ? <p className="text-xs text-[var(--danger)]">{formErrors.destination}</p> : null}
                </div>
              </div>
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
                </div>
                <div className="space-y-2">
                  <Label>Driver</Label>
                  <Select value={formState.driver_id} onValueChange={(value) => setFormState((current) => ({ ...current, driver_id: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select driver" />
                    </SelectTrigger>
                    <SelectContent>
                      {drivers.map((driver) => <SelectItem key={driver.id} value={driver.id}>{driver.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Cargo Weight (kg)</Label>
                  <Input type="number" value={formState.cargo_weight} onChange={(event) => setFormState((current) => ({ ...current, cargo_weight: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>Revenue ($)</Label>
                  <Input type="number" value={formState.revenue} onChange={(event) => setFormState((current) => ({ ...current, revenue: event.target.value }))} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Planned Distance (km)</Label>
                  <Input type="number" value={formState.planned_distance} onChange={(event) => setFormState((current) => ({ ...current, planned_distance: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={formState.status} onValueChange={(value) => setFormState((current) => ({ ...current, status: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Dispatched">Dispatched</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea value={formState.notes} onChange={(event) => setFormState((current) => ({ ...current, notes: event.target.value }))} />
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-3 text-xs space-y-1">
                <p className="font-medium text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" />Validation Rules
                </p>
                <ul className="text-blue-600 dark:text-blue-400 space-y-0.5 pl-5 list-disc">
                  <li>Vehicle and driver can be assigned later</li>
                  <li>Drafts can be dispatched when ready</li>
                  <li>Trip status updates are recorded instantly</li>
                </ul>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialogs}>Cancel</Button>
              <Button type="submit" disabled={pending}>{pending ? "Saving..." : isEditOpen ? "Save Changes" : "Create Trip"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsOpen} onOpenChange={(open) => { if (!open) closeDialogs(); }}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>{selectedTrip?.trip_number ?? "Trip Details"}</DialogTitle>
            <DialogDescription>Operational timeline and assignment summary.</DialogDescription>
          </DialogHeader>
          {selectedTrip ? (
            <div className="space-y-4 py-4 text-sm">
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-[var(--muted-fg)] text-xs uppercase tracking-wide">Route</p>
                <p className="mt-1 font-medium">{selectedTrip.source} → {selectedTrip.destination}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><span className="text-[var(--muted-fg)]">Driver</span><p className="font-medium">{selectedTrip.driver}</p></div>
                <div><span className="text-[var(--muted-fg)]">Vehicle</span><p className="font-medium">{selectedTrip.vehicle}</p></div>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] p-3">
                <p className="text-xs uppercase tracking-wide text-[var(--muted-fg)]">Timeline</p>
                <div className="mt-2 space-y-2 text-xs">
                  <div className="flex justify-between"><span>Created</span><span>{selectedTrip.created_at ? new Date(selectedTrip.created_at).toLocaleString() : "—"}</span></div>
                  <div className="flex justify-between"><span>Dispatched</span><span>{selectedTrip.dispatched_at ? new Date(selectedTrip.dispatched_at).toLocaleString() : "—"}</span></div>
                  <div className="flex justify-between"><span>Completed</span><span>{selectedTrip.completed_at ? new Date(selectedTrip.completed_at).toLocaleString() : "—"}</span></div>
                  <div className="flex justify-between"><span>Cancelled</span><span>{selectedTrip.cancelled_at ? new Date(selectedTrip.cancelled_at).toLocaleString() : "—"}</span></div>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={isAIOpen} onOpenChange={setIsAIOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--accent)]" />
              AI Trip Creation
            </DialogTitle>
            <DialogDescription>Describe the trip in plain English — AI will parse it into a structured draft.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Describe your trip</Label>
              <Textarea placeholder="e.g., Send 450kg of electronics from Mumbai to Delhi using a van..." value={aiInput} onChange={(event) => setAiInput(event.target.value)} className="min-h-[100px]" />
            </div>
            <Button onClick={handleAIParse} className="w-full gap-2" variant="accent">
              <Sparkles className="h-4 w-4" />
              Parse with AI
            </Button>

            {aiResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-4 space-y-3">
                <p className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                  AI Parsed Result
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-[var(--muted-fg)] text-xs">Source</span>
                    <p className="font-medium">{aiResult.source}</p>
                  </div>
                  <div>
                    <span className="text-[var(--muted-fg)] text-xs">Destination</span>
                    <p className="font-medium">{aiResult.destination}</p>
                  </div>
                  <div>
                    <span className="text-[var(--muted-fg)] text-xs">Cargo</span>
                    <p className="font-medium">{aiResult.cargo}</p>
                  </div>
                  <div>
                    <span className="text-[var(--muted-fg)] text-xs">Suggested Vehicle</span>
                    <p className="font-medium">{aiResult.vehicle}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1" onClick={() => setIsAIOpen(false)}>Create Trip</Button>
                  <Button size="sm" variant="outline" onClick={() => setAiResult(null)}>
                    Edit
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
