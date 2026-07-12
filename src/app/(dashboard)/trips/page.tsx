"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Route, Plus, Search, MoreHorizontal, Eye, Edit, Trash2, Download,
  MapPin, ArrowRight, Clock, CheckCircle2, XCircle, Send, Sparkles,
  ChevronLeft, ChevronRight, AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatCard } from "@/components/shared/stat-card";
import { getInitials } from "@/lib/utils";

const trips = [
  { id: "TRP-0156", source: "Mumbai", destination: "Delhi", driver: "Raj Patel", vehicle: "TRK-003", cargo_weight: 18500, planned_distance: 1422, status: "Dispatched", created_at: "2025-07-12T08:30:00Z", revenue: 28500 },
  { id: "TRP-0155", source: "Bangalore", destination: "Chennai", driver: "Arun Kumar", vehicle: "VAN-12", cargo_weight: 2200, planned_distance: 346, status: "Completed", created_at: "2025-07-11T14:00:00Z", revenue: 8200 },
  { id: "TRP-0154", source: "Hyderabad", destination: "Pune", driver: "Suresh M.", vehicle: "TRK-009", cargo_weight: 19800, planned_distance: 562, status: "Completed", created_at: "2025-07-11T06:00:00Z", revenue: 15400 },
  { id: "TRP-0153", source: "Delhi", destination: "Jaipur", driver: "Vikram S.", vehicle: "VAN-05", cargo_weight: 3100, planned_distance: 281, status: "Dispatched", created_at: "2025-07-10T22:00:00Z", revenue: 6800 },
  { id: "TRP-0152", source: "Kolkata", destination: "Patna", driver: "Amit Roy", vehicle: "TRK-015", cargo_weight: 21000, planned_distance: 597, status: "Completed", created_at: "2025-07-10T10:00:00Z", revenue: 18200 },
  { id: "TRP-0151", source: "Chennai", destination: "Kochi", driver: "Deepak J.", vehicle: "TRK-001", cargo_weight: 16500, planned_distance: 694, status: "Completed", created_at: "2025-07-09T08:00:00Z", revenue: 19600 },
  { id: "TRP-0150", source: "Pune", destination: "Mumbai", driver: "Raj Patel", vehicle: "VAN-18", cargo_weight: 1800, planned_distance: 150, status: "Cancelled", created_at: "2025-07-09T06:00:00Z", revenue: 0 },
  { id: "TRP-0149", source: "Ahmedabad", destination: "Udaipur", driver: "Alex K.", vehicle: "TRK-012", cargo_weight: 17200, planned_distance: 262, status: "Completed", created_at: "2025-07-08T12:00:00Z", revenue: 9800 },
  { id: "TRP-0148", source: "Lucknow", destination: "Varanasi", driver: "Ramesh G.", vehicle: "TRK-007", cargo_weight: 20000, planned_distance: 320, status: "Draft", created_at: "2025-07-12T10:00:00Z", revenue: 0 },
];

export default function TripsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState<null | { source: string; destination: string; cargo: string; vehicle: string }>(null);

  const filtered = trips.filter((t) => {
    const matchSearch = t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.source.toLowerCase().includes(search.toLowerCase()) ||
      t.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleAIParse = () => {
    // Simulated AI parsing
    setAiResult({ source: "Mumbai", destination: "Delhi", cargo: "450 kg electronics", vehicle: "VAN-05 (500kg cap)" });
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Trip Management</h1>
          <p className="text-sm text-[var(--muted-fg)]">Create, dispatch, and track trips across your fleet.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setIsAIOpen(true)}>
            <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            AI Create
          </Button>
          <Button size="sm" className="gap-1.5" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New Trip
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Trips" value={trips.filter(t => t.status === "Dispatched").length} icon={Route} iconColor="text-blue-600 dark:text-blue-400" glowClass="stat-glow-blue" />
        <StatCard title="Completed" value={trips.filter(t => t.status === "Completed").length} change="This month" changeType="neutral" icon={CheckCircle2} iconColor="text-emerald-600 dark:text-emerald-400" glowClass="stat-glow-green" />
        <StatCard title="Draft" value={trips.filter(t => t.status === "Draft").length} icon={Clock} iconColor="text-amber-600 dark:text-amber-400" glowClass="stat-glow-amber" />
        <StatCard title="Total Revenue" value={`$${(trips.reduce((a, t) => a + t.revenue, 0) / 1000).toFixed(1)}K`} change="+12% this week" changeType="positive" icon={Route} iconColor="text-purple-600 dark:text-purple-400" glowClass="stat-glow-purple" />
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-fg)]" />
              <Input placeholder="Search trips..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <div className="flex items-center gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] h-9 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Dispatched">Dispatched</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="gap-1.5 h-9"><Download className="h-3.5 w-3.5" />Export</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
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
                {filtered.map((trip, i) => (
                  <motion.tr key={trip.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--border-color)] last:border-0 table-row-hover">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs font-medium text-[var(--primary)]">{trip.id}</span>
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
                        <Avatar className="h-6 w-6"><AvatarFallback className="text-[10px] bg-[var(--muted)]">{getInitials(trip.driver)}</AvatarFallback></Avatar>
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
                      <Badge variant={
                        trip.status === "Completed" ? "success" :
                        trip.status === "Dispatched" ? "info" :
                        trip.status === "Cancelled" ? "danger" : "secondary"
                      } className="text-[10px] gap-1">
                        {getStatusIcon(trip.status)}
                        {trip.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer gap-2"><Eye className="h-4 w-4" />View Details</DropdownMenuItem>
                          {trip.status === "Draft" && <DropdownMenuItem className="cursor-pointer gap-2 text-blue-600"><Send className="h-4 w-4" />Dispatch</DropdownMenuItem>}
                          {trip.status === "Dispatched" && <DropdownMenuItem className="cursor-pointer gap-2 text-emerald-600"><CheckCircle2 className="h-4 w-4" />Complete</DropdownMenuItem>}
                          {trip.status === "Dispatched" && <DropdownMenuItem className="cursor-pointer gap-2 text-red-600"><XCircle className="h-4 w-4" />Cancel</DropdownMenuItem>}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer gap-2"><Edit className="h-4 w-4" />Edit</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-color)] px-6 py-4">
            <p className="text-xs text-[var(--muted-fg)]">Showing {filtered.length} of {trips.length} trips</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon-sm" disabled><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon-sm" className="bg-[var(--primary)] text-white border-[var(--primary)]">1</Button>
              <Button variant="outline" size="icon-sm" disabled><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Trip Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-[560px]">
          <DialogHeader>
            <DialogTitle>Create New Trip</DialogTitle>
            <DialogDescription>Plan and dispatch a new trip. All validations are enforced automatically.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Source</Label><Input placeholder="e.g., Mumbai" /></div>
              <div className="space-y-2"><Label>Destination</Label><Input placeholder="e.g., Delhi" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehicle</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TRK-001">TRK-001 (22,000 kg)</SelectItem>
                    <SelectItem value="VAN-05">VAN-05 (3,500 kg)</SelectItem>
                    <SelectItem value="TRK-015">TRK-015 (25,000 kg)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Driver</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="raj">Raj Patel (HMV)</SelectItem>
                    <SelectItem value="suresh">Suresh M. (LMV)</SelectItem>
                    <SelectItem value="amit">Amit Roy (HMV)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Cargo Weight (kg)</Label><Input type="number" placeholder="e.g., 18500" /></div>
              <div className="space-y-2"><Label>Revenue ($)</Label><Input type="number" placeholder="e.g., 15000" /></div>
            </div>
            <div className="space-y-2"><Label>Notes</Label><Textarea placeholder="Optional trip notes..." /></div>
            <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-3 text-xs space-y-1">
              <p className="font-medium text-blue-700 dark:text-blue-300 flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" />Validation Rules</p>
              <ul className="text-blue-600 dark:text-blue-400 space-y-0.5 pl-5 list-disc">
                <li>Cargo weight must not exceed vehicle capacity</li>
                <li>Vehicle must be Available (not On Trip / In Shop)</li>
                <li>Driver must be Available with valid license</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button variant="secondary" onClick={() => setIsCreateOpen(false)}>Save as Draft</Button>
            <Button onClick={() => setIsCreateOpen(false)}>Create & Dispatch</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AI Trip Creation Dialog */}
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
              <Textarea
                placeholder="e.g., Send 450kg of electronics from Mumbai to Delhi using a van..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            <Button onClick={handleAIParse} className="w-full gap-2" variant="accent">
              <Sparkles className="h-4 w-4" />
              Parse with AI
            </Button>

            {aiResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-4 space-y-3"
              >
                <p className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                  AI Parsed Result
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-[var(--muted-fg)] text-xs">Source</span><p className="font-medium">{aiResult.source}</p></div>
                  <div><span className="text-[var(--muted-fg)] text-xs">Destination</span><p className="font-medium">{aiResult.destination}</p></div>
                  <div><span className="text-[var(--muted-fg)] text-xs">Cargo</span><p className="font-medium">{aiResult.cargo}</p></div>
                  <div><span className="text-[var(--muted-fg)] text-xs">Suggested Vehicle</span><p className="font-medium">{aiResult.vehicle}</p></div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1">Create Trip</Button>
                  <Button size="sm" variant="outline" onClick={() => setAiResult(null)}>Edit</Button>
                </div>
              </motion.div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
