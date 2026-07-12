"use client";

import React, { useState } from "react";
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
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/shared/stat-card";
import { getInitials } from "@/lib/utils";

const drivers = [
  { id: "1", name: "Raj Patel", email: "raj@example.com", phone: "+91 98765 43210", license_number: "DL-2023-001", license_category: "HMV", license_expiry: "2026-08-15", safety_score: 96, status: "Available", total_trips: 28 },
  { id: "2", name: "Arun Kumar", email: "arun@example.com", phone: "+91 98765 43211", license_number: "DL-2023-002", license_category: "HMV", license_expiry: "2025-12-20", safety_score: 94, status: "On Trip", total_trips: 24 },
  { id: "3", name: "Suresh Mehta", email: "suresh@example.com", phone: "+91 98765 43212", license_number: "DL-2022-015", license_category: "LMV", license_expiry: "2026-03-10", safety_score: 92, status: "Available", total_trips: 22 },
  { id: "4", name: "Vikram Singh", email: "vikram@example.com", phone: "+91 98765 43213", license_number: "DL-2023-008", license_category: "HMV", license_expiry: "2026-11-05", safety_score: 91, status: "On Trip", total_trips: 20 },
  { id: "5", name: "Amit Roy", email: "amit@example.com", phone: "+91 98765 43214", license_number: "DL-2022-022", license_category: "HMV", license_expiry: "2025-07-30", safety_score: 88, status: "Available", total_trips: 18 },
  { id: "6", name: "Deepak Joshi", email: "deepak@example.com", phone: "+91 98765 43215", license_number: "DL-2023-011", license_category: "LMV", license_expiry: "2026-09-18", safety_score: 87, status: "Off Duty", total_trips: 15 },
  { id: "7", name: "Alex Kumar", email: "alex@example.com", phone: "+91 98765 43216", license_number: "DL-2022-030", license_category: "HMV", license_expiry: "2025-07-19", safety_score: 82, status: "Available", total_trips: 16 },
  { id: "8", name: "Ramesh Gupta", email: "ramesh@example.com", phone: "+91 98765 43217", license_number: "DL-2021-045", license_category: "HMV", license_expiry: "2025-02-28", safety_score: 75, status: "Suspended", total_trips: 12 },
];

export default function DriversPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filtered = drivers.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.license_number.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 80) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const isLicenseExpiring = (expiry: string) => {
    const days = Math.ceil((new Date(expiry).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days <= 30;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Driver Management</h1>
          <p className="text-sm text-[var(--muted-fg)]">Manage drivers, track licenses, and monitor safety scores.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-4 w-4" />Export</Button>
          <Button size="sm" className="gap-1.5" onClick={() => setIsAddOpen(true)}><Plus className="h-4 w-4" />Add Driver</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Drivers" value={drivers.length} icon={Users} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Available" value={drivers.filter(d => d.status === "Available").length} icon={Users} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="On Trip" value={drivers.filter(d => d.status === "On Trip").length} icon={Users} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
        <StatCard title="Avg Safety Score" value={Math.round(drivers.reduce((a, d) => a + d.safety_score, 0) / drivers.length)} icon={Shield} iconColor="text-teal-600 dark:text-teal-400" glowClass="stat-glow-teal" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search drivers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] h-9 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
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
                {filtered.map((driver, i) => (
                  <motion.tr key={driver.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="text-xs bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white">{getInitials(driver.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <p className="text-xs text-[var(--muted-fg)]">{driver.email}</p>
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
                      <Badge variant={
                        driver.status === "Available" ? "success" :
                        driver.status === "On Trip" ? "info" :
                        driver.status === "Suspended" ? "danger" : "secondary"
                      } className="text-[10px]">{driver.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer gap-2"><Eye className="h-4 w-4" /> View Profile</DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer gap-2"><Edit className="h-4 w-4" /> Edit</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer gap-2 text-[var(--danger)]"><Trash2 className="h-4 w-4" /> Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-color)] px-6 py-4">
            <p className="text-xs text-[var(--muted-fg)]">Showing {filtered.length} of {drivers.length} drivers</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon-sm" disabled><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">1</Button>
              <Button variant="outline" size="icon-sm" disabled><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Add New Driver</DialogTitle>
            <DialogDescription>Register a new driver to your fleet.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Full Name</Label><Input placeholder="e.g., John Doe" /></div>
              <div className="space-y-2"><Label>Email</Label><Input type="email" placeholder="john@example.com" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Phone Number</Label><Input placeholder="+91 98765 43210" /></div>
              <div className="space-y-2"><Label>License Number</Label><Input placeholder="DL-2024-XXX" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>License Category</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LMV">LMV</SelectItem>
                    <SelectItem value="HMV">HMV</SelectItem>
                    <SelectItem value="HTV">HTV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>License Expiry</Label><Input type="date" /></div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsAddOpen(false)}>Add Driver</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
