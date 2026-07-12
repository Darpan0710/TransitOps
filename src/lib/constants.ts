// ============================================================
// TransitOps — Application Constants
// ============================================================

export const APP_NAME = "TransitOps";
export const APP_DESCRIPTION = "AI-Powered Fleet & Logistics Management Platform";
export const APP_VERSION = "1.0.0";

// ============================================================
// Navigation
// ============================================================
export const NAV_ITEMS = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["admin", "fleet_manager", "dispatcher", "driver", "safety_officer", "financial_analyst", "viewer"],
  },
  {
    title: "Fleet",
    href: "/fleet",
    icon: "Truck",
    roles: ["admin", "fleet_manager", "dispatcher", "viewer"],
  },
  {
    title: "Drivers",
    href: "/drivers",
    icon: "Users",
    roles: ["admin", "fleet_manager", "dispatcher", "safety_officer", "viewer"],
  },
  {
    title: "Trips",
    href: "/trips",
    icon: "Route",
    roles: ["admin", "fleet_manager", "dispatcher", "driver", "viewer"],
  },
  {
    title: "Maintenance",
    href: "/maintenance",
    icon: "Wrench",
    roles: ["admin", "fleet_manager", "viewer"],
  },
  {
    title: "Fuel & Expenses",
    href: "/fuel",
    icon: "Fuel",
    roles: ["admin", "fleet_manager", "financial_analyst", "viewer"],
  },
  {
    title: "Reports",
    href: "/reports",
    icon: "BarChart3",
    roles: ["admin", "fleet_manager", "financial_analyst", "viewer"],
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: "TrendingUp",
    roles: ["admin", "fleet_manager", "financial_analyst"],
  },
  {
    title: "AI Assistant",
    href: "/ai-assistant",
    icon: "Sparkles",
    roles: ["admin", "fleet_manager", "dispatcher", "financial_analyst"],
  },
] as const;

export const BOTTOM_NAV_ITEMS = [
  {
    title: "Settings",
    href: "/settings",
    icon: "Settings",
    roles: ["admin", "fleet_manager"],
  },
] as const;

// ============================================================
// Vehicle Types & Statuses
// ============================================================
export const VEHICLE_TYPES = [
  "Truck",
  "Van",
  "Pickup",
  "Trailer",
  "Bus",
  "Car",
] as const;

export const VEHICLE_STATUSES = [
  "Available",
  "On Trip",
  "In Shop",
  "Retired",
] as const;

export const DRIVER_STATUSES = [
  "Available",
  "On Trip",
  "Off Duty",
  "Suspended",
] as const;

export const TRIP_STATUSES = [
  "Draft",
  "Dispatched",
  "Completed",
  "Cancelled",
] as const;

export const MAINTENANCE_TYPES = [
  "Routine",
  "Repair",
  "Inspection",
  "Emergency",
] as const;

export const EXPENSE_TYPES = [
  "Toll",
  "Parking",
  "Fine",
  "Insurance",
  "Other",
] as const;

export const USER_ROLES = [
  "admin",
  "fleet_manager",
  "dispatcher",
  "driver",
  "safety_officer",
  "financial_analyst",
  "viewer",
] as const;

// ============================================================
// Status Colors for Charts
// ============================================================
export const STATUS_CHART_COLORS = {
  Available: "#22c55e",
  "On Trip": "#3b82f6",
  "In Shop": "#f59e0b",
  Retired: "#94a3b8",
  "Off Duty": "#94a3b8",
  Suspended: "#ef4444",
  Draft: "#94a3b8",
  Dispatched: "#3b82f6",
  Completed: "#22c55e",
  Cancelled: "#ef4444",
} as const;

// ============================================================
// Demo / Seed Data Counts
// ============================================================
export const DEMO_VEHICLES_COUNT = 24;
export const DEMO_DRIVERS_COUNT = 18;
export const DEMO_TRIPS_COUNT = 156;
