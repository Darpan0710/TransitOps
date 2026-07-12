import { createClient } from "@/lib/supabase/server";
import { DashboardContent, type DashboardPageData } from "./dashboard-content";
import type { DashboardKPIs, AIInsight } from "@/types";
import { fallbackDrivers, fallbackFuelLogs, fallbackMaintenanceLogs, fallbackTrips, fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

function buildKpis(
  vehicles: Array<{ status: string }>,
  drivers: Array<{ status: string }>,
  trips: Array<{ status: string; revenue?: number | null; planned_distance?: number | null; actual_distance?: number | null }>,
  fuelLogs: Array<{ cost: number; liters: number }>,
  maintenanceLogs: Array<{ cost: number }>,
  vehicleCount: number,
): DashboardKPIs {
  const totalVehicles = vehicleCount;
  const availableVehicles = vehicles.filter((vehicle) => vehicle.status === "Available").length;
  const onTripVehicles = vehicles.filter((vehicle) => vehicle.status === "On Trip").length;
  const inMaintenanceVehicles = vehicles.filter((vehicle) => vehicle.status === "In Shop").length;
  const retiredVehicles = vehicles.filter((vehicle) => vehicle.status === "Retired").length;

  const totalDrivers = drivers.length;
  const availableDrivers = drivers.filter((driver) => driver.status === "Available").length;
  const onDutyDrivers = drivers.filter((driver) => driver.status === "Available" || driver.status === "On Trip").length;

  const activeTrips = trips.filter((trip) => trip.status === "Dispatched").length;
  const completedTrips = trips.filter((trip) => trip.status === "Completed").length;
  const totalRevenue = trips.reduce((sum, trip) => sum + Number(trip.revenue ?? 0), 0);
  const totalFuelCost = fuelLogs.reduce((sum, log) => sum + Number(log.cost ?? 0), 0);
  const totalMaintenanceCost = maintenanceLogs.reduce((sum, log) => sum + Number(log.cost ?? 0), 0);

  const totalDistance = trips.reduce((sum, trip) => sum + Number(trip.actual_distance ?? trip.planned_distance ?? 0), 0);
  const totalFuelConsumed = fuelLogs.reduce((sum, log) => sum + Number(log.liters ?? 0), 0);
  const avgFuelEfficiency = totalFuelConsumed > 0 ? Number((totalDistance / totalFuelConsumed).toFixed(1)) : 0;
  const fleetUtilization = totalVehicles > 0 ? Number(((availableVehicles + onTripVehicles) / totalVehicles * 100).toFixed(1)) : 0;

  return {
    total_vehicles: totalVehicles,
    available_vehicles: availableVehicles,
    on_trip_vehicles: onTripVehicles,
    in_maintenance_vehicles: inMaintenanceVehicles,
    retired_vehicles: retiredVehicles,
    total_drivers: totalDrivers,
    available_drivers: availableDrivers,
    on_duty_drivers: onDutyDrivers,
    active_trips: activeTrips,
    completed_trips: completedTrips,
    total_revenue: totalRevenue,
    total_fuel_cost: totalFuelCost,
    total_maintenance_cost: totalMaintenanceCost,
    fleet_utilization: fleetUtilization,
    avg_fuel_efficiency: avgFuelEfficiency,
  };
}

function buildRevenueData(
  trips: Array<{ created_at?: string | null; revenue?: number | null }>,
  fuelLogs: Array<{ cost: number; date?: string | null }>,
  maintenanceLogs: Array<{ cost: number; opened_at?: string | null }>,
): Array<{ month: string; revenue: number; fuel: number; maintenance: number }> {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const revenueByMonth = new Map<string, { revenue: number; fuel: number; maintenance: number }>();

  monthNames.forEach((month) => {
    revenueByMonth.set(month, { revenue: 0, fuel: 0, maintenance: 0 });
  });

  trips.forEach((trip) => {
    if (!trip.created_at) return;
    const date = new Date(trip.created_at);
    const month = monthNames[date.getMonth()];
    const entry = revenueByMonth.get(month);
    if (entry) {
      entry.revenue += Number(trip.revenue ?? 0);
    }
  });

  fuelLogs.forEach((log) => {
    if (!log.date) return;
    const date = new Date(log.date);
    const month = monthNames[date.getMonth()];
    const entry = revenueByMonth.get(month);
    if (entry) {
      entry.fuel += Number(log.cost ?? 0);
    }
  });

  maintenanceLogs.forEach((log) => {
    if (!log.opened_at) return;
    const date = new Date(log.opened_at);
    const month = monthNames[date.getMonth()];
    const entry = revenueByMonth.get(month);
    if (entry) {
      entry.maintenance += Number(log.cost ?? 0);
    }
  });

  return monthNames.slice(0, 6).map((month) => {
    const entry = revenueByMonth.get(month);
    return {
      month,
      revenue: entry?.revenue ?? 0,
      fuel: entry?.fuel ?? 0,
      maintenance: entry?.maintenance ?? 0,
    };
  });
}

function buildFleetStatusData(vehicles: Array<{ status: string }>): Array<{ name: string; value: number; fill: string }> {
  return [
    { name: "Available", value: vehicles.filter((vehicle) => vehicle.status === "Available").length, fill: "#22c55e" },
    { name: "On Trip", value: vehicles.filter((vehicle) => vehicle.status === "On Trip").length, fill: "#3b82f6" },
    { name: "In Shop", value: vehicles.filter((vehicle) => vehicle.status === "In Shop").length, fill: "#f59e0b" },
    { name: "Retired", value: vehicles.filter((vehicle) => vehicle.status === "Retired").length, fill: "#94a3b8" },
  ];
}

function buildTripActivityData(trips: Array<{ created_at?: string | null; status?: string | null }>): Array<{ day: string; trips: number; completed: number }> {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const counts = days.map((day) => ({ day, trips: 0, completed: 0 }));

  trips.forEach((trip) => {
    if (!trip.created_at) return;
    const date = new Date(trip.created_at);
    const dayIndex = (date.getDay() + 6) % 7;
    const entry = counts[dayIndex];
    if (!entry) return;
    entry.trips += 1;
    if (trip.status === "Completed") {
      entry.completed += 1;
    }
  });

  return counts;
}

function buildRecentTrips(
  trips: Array<{ trip_number?: string | null; source?: string | null; destination?: string | null; driver_id?: string | null; vehicle_id?: string | null; status?: string | null; actual_distance?: number | null; planned_distance?: number | null }>,
  drivers: Array<{ id: string; name: string }>,
  vehicles: Array<{ id: string; reg_number?: string | null; name?: string | null }>,
): Array<{ id: string; source: string; destination: string; driver: string; vehicle: string; status: string; distance: string }> {
  const driverLookup = new Map(drivers.map((driver) => [driver.id, driver.name]));
  const vehicleLookup = new Map(vehicles.map((vehicle) => [vehicle.id, vehicle.reg_number ?? vehicle.name ?? "Unassigned"]));

  return trips.slice(0, 5).map((trip) => ({
    id: trip.trip_number ?? "TRIP",
    source: trip.source ?? "Unknown",
    destination: trip.destination ?? "Unknown",
    driver: trip.driver_id ? driverLookup.get(trip.driver_id) ?? "Unassigned" : "Unassigned",
    vehicle: trip.vehicle_id ? vehicleLookup.get(trip.vehicle_id) ?? "Unassigned" : "Unassigned",
    status: trip.status ?? "Draft",
    distance: `${Number(trip.actual_distance ?? trip.planned_distance ?? 0).toLocaleString()} km`,
  }));
}

function buildRecentActivities(
  trips: Array<{ trip_number?: string | null; status?: string | null; created_at?: string | null }>,
  maintenanceLogs: Array<{ description?: string | null }>,
  fuelLogs: Array<{ cost?: number | null }>,
): Array<{ time: string; event: string; type: "success" | "warning" | "info" }> {
  const activities: Array<{ time: string; event: string; type: "success" | "warning" | "info" }> = [];

  trips.slice(0, 3).forEach((trip) => {
    const tripDate = trip.created_at ? new Date(trip.created_at) : new Date();
    const timeLabel = `${Math.max(1, Math.round((Date.now() - tripDate.getTime()) / 60000 / 60))}h ago`;
    activities.push({
      time: timeLabel,
      event: trip.status === "Completed" ? `${trip.trip_number ?? "Trip"} completed successfully` : `${trip.trip_number ?? "Trip"} ${trip.status?.toLowerCase() ?? "updated"}`,
      type: trip.status === "Completed" ? "success" : "info",
    });
  });

  maintenanceLogs.slice(0, 2).forEach((log) => {
    activities.push({
      time: "Today",
      event: `Maintenance ${log.description ?? "logged"}`,
      type: "warning",
    });
  });

  fuelLogs.slice(0, 2).forEach((log) => {
    activities.push({
      time: "Today",
      event: `Fuel log added (${Number(log.cost ?? 0).toFixed(0)} USD)`,
      type: "info",
    });
  });

  return activities.slice(0, 6);
}

function buildAiInsights(trips: Array<{ status?: string | null; revenue?: number | null }>): AIInsight[] {
  const insights: AIInsight[] = [];

  if (trips.length > 0) {
    insights.push({
      id: "insight-1",
      title: "Route Momentum",
      description: `${trips.filter((trip) => trip.status === "Completed").length} completed trips are contributing to steady revenue growth.`,
      type: "success",
      icon: "🛣️",
      action: "Review",
      actionHref: "/trips",
      created_at: new Date().toISOString(),
    });
  }

  if (trips.some((trip) => Number(trip.revenue ?? 0) > 0)) {
    insights.push({
      id: "insight-2",
      title: "Revenue Snapshot",
      description: "Revenue from recent trips continues to build, signaling healthy dispatch activity.",
      type: "info",
      icon: "💰",
      action: "View",
      actionHref: "/reports",
      created_at: new Date().toISOString(),
    });
  }

  return insights;
}

function buildTopDrivers(
  drivers: Array<{ id: string; name: string }>,
  trips: Array<{ driver_id?: string | null }>,
): Array<{ name: string; trips: number; score: number; distance: string }> {
  const driverTripCounts = new Map<string, number>();
  trips.forEach((trip) => {
    if (!trip.driver_id) return;
    driverTripCounts.set(trip.driver_id, (driverTripCounts.get(trip.driver_id) ?? 0) + 1);
  });

  return drivers
    .map((driver) => ({
      name: driver.name,
      trips: driverTripCounts.get(driver.id) ?? 0,
      score: 90 + Math.min(10, Math.floor((driverTripCounts.get(driver.id) ?? 0) / 2)),
      distance: `${(driverTripCounts.get(driver.id) ?? 0) * 180} km`,
    }))
    .sort((a, b) => b.trips - a.trips)
    .slice(0, 4);
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const [{ data: profileData }, { data: vehiclesData }, { data: driversData }, { data: tripsData }, { data: fuelData }, { data: maintenanceData }] = await Promise.all([
    supabase.from("profiles").select("full_name").limit(1).maybeSingle(),
    supabase.from("vehicles").select("id,status").eq("is_deleted", false),
    supabase.from("drivers").select("id,name,status").eq("is_deleted", false),
    supabase.from("trips").select("id,trip_number,source,destination,status,revenue,planned_distance,actual_distance,created_at,driver_id,vehicle_id").eq("is_deleted", false).order("created_at", { ascending: false }).limit(10),
    supabase.from("fuel_logs").select("cost,liters,date").order("date", { ascending: false }).limit(20),
    supabase.from("maintenance_logs").select("cost,description,opened_at").order("opened_at", { ascending: false }).limit(20),
  ]);

  const profileName = profileData?.full_name ?? "Dispatcher";
  const vehicles = ((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as Array<{ id: string; status: string }>;
  const drivers = ((driversData?.length ? driversData : fallbackDrivers) ?? fallbackDrivers) as Array<{ id: string; name: string; status?: string | null }>;
  const trips = ((tripsData?.length ? tripsData : fallbackTrips) ?? fallbackTrips) as Array<{ id?: string | null; trip_number?: string | null; source?: string | null; destination?: string | null; driver_id?: string | null; vehicle_id?: string | null; status?: string | null; revenue?: number | null; planned_distance?: number | null; actual_distance?: number | null; created_at?: string | null }>;
  const fuelLogs = ((fuelData?.length ? fuelData : fallbackFuelLogs) ?? fallbackFuelLogs) as Array<{ cost: number; liters: number; date?: string | null }>;
  const maintenanceLogs = ((maintenanceData?.length ? maintenanceData : fallbackMaintenanceLogs) ?? fallbackMaintenanceLogs) as Array<{ cost: number; description?: string | null; opened_at?: string | null }>;

  const kpis = buildKpis(
    vehicles,
    drivers as Array<{ status: string }>,
    trips as Array<{ status: string; revenue?: number | null; planned_distance?: number | null; actual_distance?: number | null }>,
    fuelLogs,
    maintenanceLogs,
    vehicles.length,
  );
  const revenueData = buildRevenueData(trips, fuelLogs, maintenanceLogs);
  const fleetStatusData = buildFleetStatusData(vehicles);
  const tripActivityData = buildTripActivityData(trips);
  const recentTrips = buildRecentTrips(trips, drivers, vehicles);
  const recentActivities = buildRecentActivities(trips, maintenanceLogs, fuelLogs);
  const aiInsights = buildAiInsights(trips);
  const topDrivers = buildTopDrivers(drivers, trips);

  const data: DashboardPageData = {
    profileName,
    kpis,
    revenueData,
    fleetStatusData,
    tripActivityData,
    recentTrips,
    recentActivities,
    aiInsights,
    topDrivers,
  };

  return <DashboardContent data={data} />;
}