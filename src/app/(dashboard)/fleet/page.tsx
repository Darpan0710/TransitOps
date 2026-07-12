"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Download,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/shared/stat-card";
import { cn, getStatusColor, getVehicleTypeIcon, formatCurrency } from "@/lib/utils";

const vehicles = [
  { id: "1", reg_number: "TRK-001", name: "Freightliner Cascadia", model: "2023", type: "Truck", max_load_capacity: 22000, odometer: 145200, acquisition_cost: 145000, status: "Available", year: 2023 },
  { id: "2", reg_number: "TRK-003", name: "Volvo VNL 860", model: "2022", type: "Truck", max_load_capacity: 20000, odometer: 198400, acquisition_cost: 162000, status: "On Trip", year: 2022 },
  { id: "3", reg_number: "VAN-05", name: "Mercedes Sprinter", model: "2024", type: "Van", max_load_capacity: 3500, odometer: 32100, acquisition_cost: 52000, status: "Available", year: 2024 },
  { id: "4", reg_number: "TRK-007", name: "Kenworth T680", model: "2023", type: "Truck", max_load_capacity: 24000, odometer: 167800, acquisition_cost: 155000, status: "In Shop", year: 2023 },
  { id: "5", reg_number: "VAN-12", name: "Ford Transit", model: "2023", type: "Van", max_load_capacity: 2800, odometer: 54300, acquisition_cost: 38000, status: "Available", year: 2023 },
  { id: "6", reg_number: "TRK-009", name: "Peterbilt 579", model: "2024", type: "Truck", max_load_capacity: 23000, odometer: 89200, acquisition_cost: 170000, status: "On Trip", year: 2024 },
  { id: "7", reg_number: "PKP-02", name: "Ram 3500", model: "2023", type: "Pickup", max_load_capacity: 3200, odometer: 28700, acquisition_cost: 62000, status: "Available", year: 2023 },
  { id: "8", reg_number: "TRK-012", name: "International LT", model: "2022", type: "Truck", max_load_capacity: 21000, odometer: 212000, acquisition_cost: 138000, status: "Available", year: 2022 },
  { id: "9", reg_number: "VAN-18", name: "Chevrolet Express", model: "2024", type: "Van", max_load_capacity: 2400, odometer: 15600, acquisition_cost: 35000, status: "On Trip", year: 2024 },
  { id: "10", reg_number: "TRK-015", name: "Mack Anthem", model: "2023", type: "Truck", max_load_capacity: 25000, odometer: 178500, acquisition_cost: 158000, status: "Available", year: 2023 },
  { id: "11", reg_number: "BUS-01", name: "Blue Bird Vision", model: "2023", type: "Bus", max_load_capacity: 12000, odometer: 67400, acquisition_cost: 95000, status: "Retired", year: 2023 },
  { id: "12", reg_number: "TRL-04", name: "Great Dane Trailer", model: "2022", type: "Trailer", max_load_capacity: 30000, odometer: 0, acquisition_cost: 42000, status: "Available", year: 2022 },
];

export default function FleetPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch =
      v.reg_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || v.status === statusFilter;
    const matchesType = typeFilter === "all" || v.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const statusCounts = {
    Available: vehicles.filter((v) => v.status === "Available").length,
    "On Trip": vehicles.filter((v) => v.status === "On Trip").length,
    "In Shop": vehicles.filter((v) => v.status === "In Shop").length,
    Retired: vehicles.filter((v) => v.status === "Retired").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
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
          <Button size="sm" className="gap-1.5" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Vehicles"
          value={vehicles.length}
          icon={Truck}
          iconColor="text-blue-600 dark:text-blue-400"
          glowClass="stat-glow-blue"
        />
        <StatCard
          title="Available"
          value={statusCounts.Available}
          change={`${Math.round((statusCounts.Available / vehicles.length) * 100)}% of fleet`}
          changeType="positive"
          icon={Truck}
          iconColor="text-emerald-600 dark:text-emerald-400"
          glowClass="stat-glow-green"
        />
        <StatCard
          title="On Trip"
          value={statusCounts["On Trip"]}
          icon={Truck}
          iconColor="text-purple-600 dark:text-purple-400"
          glowClass="stat-glow-purple"
        />
        <StatCard
          title="In Maintenance"
          value={statusCounts["In Shop"]}
          icon={Truck}
          iconColor="text-amber-600 dark:text-amber-400"
          glowClass="stat-glow-amber"
        />
      </div>

      {/* Filters + Table */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input
                placeholder="Search vehicles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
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
                {filteredVehicles.map((vehicle, i) => (
                  <motion.tr
                    key={vehicle.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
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
                          vehicle.status === "Available" ? "success" :
                          vehicle.status === "On Trip" ? "info" :
                          vehicle.status === "In Shop" ? "warning" : "secondary"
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
                          <DropdownMenuItem className="cursor-pointer gap-2">
                            <Eye className="h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer gap-2">
                            <Edit className="h-4 w-4" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]">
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

          {/* Pagination */}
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
        </CardContent>
      </Card>

      {/* Add Vehicle Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Add New Vehicle</DialogTitle>
            <DialogDescription>Add a new vehicle to your fleet registry.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="reg_number">Registration Number</Label>
                <Input id="reg_number" placeholder="e.g., TRK-016" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v_type">Vehicle Type</Label>
                <Select>
                  <SelectTrigger id="v_type"><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Truck">Truck</SelectItem>
                    <SelectItem value="Van">Van</SelectItem>
                    <SelectItem value="Pickup">Pickup</SelectItem>
                    <SelectItem value="Trailer">Trailer</SelectItem>
                    <SelectItem value="Bus">Bus</SelectItem>
                    <SelectItem value="Car">Car</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="v_name">Vehicle Name / Model</Label>
              <Input id="v_name" placeholder="e.g., Freightliner Cascadia 2024" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity">Max Load Capacity (kg)</Label>
                <Input id="capacity" type="number" placeholder="e.g., 22000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cost">Acquisition Cost ($)</Label>
                <Input id="cost" type="number" placeholder="e.g., 145000" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="v_notes">Notes</Label>
              <Textarea id="v_notes" placeholder="Optional notes about this vehicle..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsAddDialogOpen(false)}>Add Vehicle</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
