"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCommandPaletteStore } from "@/stores/ui-store";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Truck,
  Users,
  Route,
  Wrench,
  Fuel,
  BarChart3,
  TrendingUp,
  Sparkles,
  Settings,
  Search,
  Plus,
  FileText,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  group: string;
  keywords?: string[];
}

export function CommandPalette() {
  const router = useRouter();
  const { isOpen, close } = useCommandPaletteStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: CommandItem[] = [
    // Navigation
    { id: "nav-dashboard", title: "Dashboard", subtitle: "Overview & KPIs", icon: LayoutDashboard, action: () => router.push("/dashboard"), group: "Navigation", keywords: ["home", "overview"] },
    { id: "nav-fleet", title: "Fleet Management", subtitle: "Vehicles & status", icon: Truck, action: () => router.push("/fleet"), group: "Navigation", keywords: ["vehicles", "cars", "trucks"] },
    { id: "nav-drivers", title: "Drivers", subtitle: "Driver profiles & safety", icon: Users, action: () => router.push("/drivers"), group: "Navigation", keywords: ["people", "staff"] },
    { id: "nav-trips", title: "Trips", subtitle: "Trip lifecycle & dispatch", icon: Route, action: () => router.push("/trips"), group: "Navigation", keywords: ["routes", "dispatch", "delivery"] },
    { id: "nav-maintenance", title: "Maintenance", subtitle: "Repairs & inspections", icon: Wrench, action: () => router.push("/maintenance"), group: "Navigation", keywords: ["repair", "service"] },
    { id: "nav-fuel", title: "Fuel & Expenses", subtitle: "Fuel logs & costs", icon: Fuel, action: () => router.push("/fuel"), group: "Navigation", keywords: ["gas", "diesel", "expenses"] },
    { id: "nav-reports", title: "Reports", subtitle: "Analytics & exports", icon: BarChart3, action: () => router.push("/reports"), group: "Navigation", keywords: ["charts", "analytics"] },
    { id: "nav-analytics", title: "Analytics", subtitle: "Trends & insights", icon: TrendingUp, action: () => router.push("/analytics"), group: "Navigation", keywords: ["trends", "data"] },
    { id: "nav-ai", title: "AI Assistant", subtitle: "Ask about your fleet", icon: Sparkles, action: () => router.push("/ai-assistant"), group: "Navigation", keywords: ["chat", "gemini", "ask"] },
    { id: "nav-settings", title: "Settings", subtitle: "Account & preferences", icon: Settings, action: () => router.push("/settings"), group: "Navigation", keywords: ["account", "profile", "preferences"] },
    // Quick Actions
    { id: "act-trip", title: "Create New Trip", subtitle: "Open trip creation form", icon: Plus, action: () => router.push("/trips"), group: "Quick Actions", keywords: ["new", "add", "create"] },
    { id: "act-vehicle", title: "Add Vehicle", subtitle: "Register a new vehicle", icon: Plus, action: () => router.push("/fleet"), group: "Quick Actions", keywords: ["new", "add", "register"] },
    { id: "act-driver", title: "Add Driver", subtitle: "Register a new driver", icon: Plus, action: () => router.push("/drivers"), group: "Quick Actions", keywords: ["new", "add", "hire"] },
    { id: "act-fuel", title: "Log Fuel", subtitle: "Record fuel fill-up", icon: Fuel, action: () => router.push("/fuel"), group: "Quick Actions", keywords: ["gas", "fill"] },
    { id: "act-maint", title: "Log Maintenance", subtitle: "Open maintenance record", icon: Wrench, action: () => router.push("/maintenance"), group: "Quick Actions", keywords: ["repair", "service"] },
    { id: "act-report", title: "Generate Report", subtitle: "Export fleet report", icon: FileText, action: () => router.push("/reports"), group: "Quick Actions", keywords: ["export", "csv", "pdf"] },
  ];

  const filtered = query.trim()
    ? items.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle?.toLowerCase().includes(q) ||
          item.keywords?.some((k) => k.includes(q))
        );
      })
    : items;

  const groups = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const flatFiltered = Object.values(groups).flat();

  const handleSelect = useCallback(
    (item: CommandItem) => {
      close();
      setQuery("");
      item.action();
    },
    [close]
  );

  // Keyboard shortcut to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        useCommandPaletteStore.getState().toggle();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Arrow key navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, flatFiltered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (flatFiltered[selectedIndex]) handleSelect(flatFiltered[selectedIndex]);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, flatFiltered, handleSelect]);

  // Reset on open/query change
  useEffect(() => setSelectedIndex(0), [query, isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-[560px] p-0 gap-0 overflow-hidden bg-[var(--card-bg)]">
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3">
          <Search className="h-5 w-5 text-[var(--muted-fg)] shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, pages, actions..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted-fg)]"
            autoFocus
          />
          <kbd className="rounded-md border border-[var(--border-color)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--muted-fg)]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {flatFiltered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-[var(--muted-fg)]">No results found</p>
              <p className="text-xs text-[var(--muted-fg)] mt-1">Try a different search term</p>
            </div>
          ) : (
            Object.entries(groups).map(([group, groupItems]) => (
              <div key={group} className="mb-2">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                  {group}
                </p>
                {groupItems.map((item) => {
                  const globalIndex = flatFiltered.indexOf(item);
                  const isSelected = globalIndex === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(globalIndex)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer",
                        isSelected
                          ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                          : "text-[var(--fg)] hover:bg-[var(--muted)]"
                      )}
                    >
                      <div className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors",
                        isSelected ? "bg-[var(--primary)]/15" : "bg-[var(--muted)]"
                      )}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{item.title}</p>
                        {item.subtitle && (
                          <p className="text-xs text-[var(--muted-fg)] truncate">{item.subtitle}</p>
                        )}
                      </div>
                      {isSelected && (
                        <ArrowRight className="h-4 w-4 text-[var(--primary)] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--border-color)] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] text-[var(--muted-fg)]">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-[var(--border-color)] bg-[var(--muted)] px-1 py-0.5 font-mono">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-[var(--border-color)] bg-[var(--muted)] px-1 py-0.5 font-mono">↵</kbd>
              Select
            </span>
          </div>
          <span className="text-[10px] text-[var(--muted-fg)]">
            TransitOps Command Palette
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
