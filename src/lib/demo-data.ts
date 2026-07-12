// Demo data for the dashboard
import type { DashboardKPIs, AIInsight } from "@/types";

export const dashboardKPIs: DashboardKPIs = {
  total_vehicles: 142,
  available_vehicles: 89,
  on_trip_vehicles: 38,
  in_maintenance_vehicles: 12,
  retired_vehicles: 3,
  total_drivers: 96,
  available_drivers: 54,
  on_duty_drivers: 38,
  active_trips: 38,
  completed_trips: 1247,
  total_revenue: 284500,
  total_fuel_cost: 45200,
  total_maintenance_cost: 18700,
  fleet_utilization: 73.2,
  avg_fuel_efficiency: 8.4,
};

export const revenueData = [
  { month: "Jan", revenue: 42000, fuel: 6800, maintenance: 3200 },
  { month: "Feb", revenue: 38500, fuel: 7200, maintenance: 2800 },
  { month: "Mar", revenue: 45000, fuel: 6500, maintenance: 4100 },
  { month: "Apr", revenue: 48200, fuel: 7800, maintenance: 2400 },
  { month: "May", revenue: 52000, fuel: 7100, maintenance: 3600 },
  { month: "Jun", revenue: 58800, fuel: 8200, maintenance: 2600 },
];

export const fleetStatusData = [
  { name: "Available", value: 89, fill: "#22c55e" },
  { name: "On Trip", value: 38, fill: "#3b82f6" },
  { name: "In Shop", value: 12, fill: "#f59e0b" },
  { name: "Retired", value: 3, fill: "#94a3b8" },
];

export const tripActivityData = [
  { day: "Mon", trips: 24, completed: 22 },
  { day: "Tue", trips: 28, completed: 26 },
  { day: "Wed", trips: 32, completed: 30 },
  { day: "Thu", trips: 26, completed: 24 },
  { day: "Fri", trips: 35, completed: 32 },
  { day: "Sat", trips: 18, completed: 17 },
  { day: "Sun", trips: 12, completed: 11 },
];

export const fuelEfficiencyData = [
  { month: "Jan", efficiency: 7.8 },
  { month: "Feb", efficiency: 7.6 },
  { month: "Mar", efficiency: 8.1 },
  { month: "Apr", efficiency: 8.3 },
  { month: "May", efficiency: 8.0 },
  { month: "Jun", efficiency: 8.4 },
];

export const recentTrips = [
  { id: "TRP-0156", source: "Mumbai", destination: "Delhi", driver: "Raj Patel", vehicle: "TRK-007", status: "Dispatched", distance: "1,422 km" },
  { id: "TRP-0155", source: "Bangalore", destination: "Chennai", driver: "Arun Kumar", vehicle: "VAN-12", status: "Completed", distance: "346 km" },
  { id: "TRP-0154", source: "Hyderabad", destination: "Pune", driver: "Suresh M.", vehicle: "TRK-003", status: "Completed", distance: "562 km" },
  { id: "TRP-0153", source: "Delhi", destination: "Jaipur", driver: "Vikram S.", vehicle: "VAN-05", status: "Dispatched", distance: "281 km" },
  { id: "TRP-0152", source: "Kolkata", destination: "Patna", driver: "Amit Roy", vehicle: "TRK-015", status: "Completed", distance: "597 km" },
];

export const recentActivities = [
  { time: "2 min ago", event: "Trip TRP-0156 dispatched", type: "info" as const, icon: "route" },
  { time: "18 min ago", event: "Vehicle TRK-003 returned to depot", type: "success" as const, icon: "truck" },
  { time: "45 min ago", event: "Maintenance completed for VAN-08", type: "success" as const, icon: "wrench" },
  { time: "1 hour ago", event: "Driver license expiry alert: Alex K.", type: "warning" as const, icon: "alert" },
  { time: "2 hours ago", event: "Fuel log added for TRK-015 (42L)", type: "info" as const, icon: "fuel" },
  { time: "3 hours ago", event: "Trip TRP-0155 completed successfully", type: "success" as const, icon: "check" },
];

export const aiInsights: AIInsight[] = [
  {
    id: "1",
    title: "Fuel Anomaly Detected",
    description: "TRK-012 consumed 35% more fuel than average on the Mumbai-Pune route. Recommend fuel system inspection.",
    type: "warning",
    icon: "⚠️",
    action: "View Details",
    actionHref: "/fleet/trk-012",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Maintenance Prediction",
    description: "VAN-05 is due for brake pad replacement in approximately 2,400 km based on wear patterns.",
    type: "info",
    icon: "🔧",
    action: "Schedule",
    actionHref: "/maintenance",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Route Optimization",
    description: "Alternative route for Delhi-Jaipur saves 23 minutes and 4.2L fuel based on current traffic data.",
    type: "success",
    icon: "🛣️",
    action: "Apply",
    actionHref: "/trips",
    created_at: new Date().toISOString(),
  },
];

export const topDrivers = [
  { name: "Raj Patel", trips: 28, score: 96, distance: "12,450 km" },
  { name: "Arun Kumar", trips: 24, score: 94, distance: "10,200 km" },
  { name: "Suresh M.", trips: 22, score: 92, distance: "9,800 km" },
  { name: "Vikram S.", trips: 20, score: 91, distance: "8,600 km" },
];
