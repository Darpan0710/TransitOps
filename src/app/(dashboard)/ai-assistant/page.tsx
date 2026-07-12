import { createClient } from "@/lib/supabase/server";
import { AIAssistantPanel } from "@/components/shared/ai-assistant-panel";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Fuel, Truck, User, Wrench, Route, Lightbulb } from "lucide-react";

interface AssistantMetrics {
  totalVehicles: number;
  availableVehicles: number;
  activeTrips: number;
  completedTrips: number;
  totalRevenue: number;
  avgFuelEfficiency: number;
  overdueMaintenance: number;
  atRiskDrivers: number;
  topVehicle: string;
  topDriver: string;
}

function buildMetrics(
  vehicles: Array<{ id: string; status?: string | null; reg_number?: string | null; name?: string | null }>,
  trips: Array<{ status?: string | null; revenue?: number | null; planned_distance?: number | null; actual_distance?: number | null }>,
  fuelLogs: Array<{ liters?: number | null; cost?: number | null }>,
  maintenanceLogs: Array<{ is_active?: boolean | null; cost?: number | null }>,
  drivers: Array<{ status?: string | null; name?: string | null }>,
) {
  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((vehicle) => vehicle.status === "Available").length;
  const activeTrips = trips.filter((trip) => trip.status === "Dispatched").length;
  const completedTrips = trips.filter((trip) => trip.status === "Completed").length;
  const totalRevenue = trips.reduce((sum, trip) => sum + Number(trip.revenue ?? 0), 0);

  const totalFuelConsumed = fuelLogs.reduce((sum, log) => sum + Number(log.liters ?? 0), 0);
  const totalDistance = trips.reduce((sum, trip) => sum + Number(trip.actual_distance ?? trip.planned_distance ?? 0), 0);
  const avgFuelEfficiency = totalFuelConsumed > 0 ? Number((totalDistance / totalFuelConsumed).toFixed(1)) : 0;
  const overdueMaintenance = maintenanceLogs.filter((log) => log.is_active).length;
  const atRiskDrivers = drivers.filter((driver) => driver.status !== "Available").length;
  const topVehicle = vehicles[0]?.reg_number ?? vehicles[0]?.name ?? "Fleet vehicle";
  const topDriver = drivers[0]?.name ?? "Dispatcher";

  return {
    totalVehicles,
    availableVehicles,
    activeTrips,
    completedTrips,
    totalRevenue,
    avgFuelEfficiency,
    overdueMaintenance,
    atRiskDrivers,
    topVehicle,
    topDriver,
  } satisfies AssistantMetrics;
}

export default async function AIAssistantPage() {
  const supabase = await createClient();

  const [{ data: vehiclesData }, { data: tripsData }, { data: fuelData }, { data: maintenanceData }, { data: driversData }] = await Promise.all([
    supabase.from("vehicles").select("id,reg_number,name,status").eq("is_deleted", false).limit(10),
    supabase.from("trips").select("id,status,revenue,source,destination").eq("is_deleted", false).order("created_at", { ascending: false }).limit(5),
    supabase.from("fuel_logs").select("liters,cost").order("date", { ascending: false }).limit(10),
    supabase.from("maintenance_logs").select("is_active,cost").order("opened_at", { ascending: false }).limit(10),
    supabase.from("drivers").select("id,name,status").eq("is_deleted", false).limit(10),
  ]);

  const vehicles = (vehiclesData ?? []) as Array<{ id: string; status?: string | null; reg_number?: string | null; name?: string | null }>;
  const trips = (tripsData ?? []) as Array<{ id?: string | null; status?: string | null; revenue?: number | null; source?: string | null; destination?: string | null; planned_distance?: number | null; actual_distance?: number | null }>;
  const fuelLogs = (fuelData ?? []) as Array<{ liters?: number | null; cost?: number | null }>;
  const maintenanceLogs = (maintenanceData ?? []) as Array<{ is_active?: boolean | null; cost?: number | null }>;
  const drivers = (driversData ?? []) as Array<{ id: string; name?: string | null; status?: string | null }>;

  const metrics = buildMetrics(vehicles, trips, fuelLogs, maintenanceLogs, drivers);
  const profileName = "Dispatcher";

  const context = {
    profileName,
    metrics,
    recentTrips: (trips ?? []).slice(0, 3).map((trip) => ({
      id: trip.id ?? "TRIP",
      source: trip.source ?? "Unknown",
      destination: trip.destination ?? "Unknown",
      status: trip.status ?? "Draft",
    })),
    suggestions: [
      { text: "Which vehicle has the worst fuel efficiency?", icon: "fuel" },
      { text: "Summarize fleet health for this month", icon: "truck" },
      { text: "Which drivers have the highest safety scores?", icon: "user" },
      { text: "What is the total maintenance cost this quarter?", icon: "wrench" },
      { text: "Show me trips that generated the most revenue", icon: "route" },
      { text: "Predict maintenance needs for next week", icon: "lightbulb" },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2" style={{ fontFamily: "var(--font-display)" }}>
            <Sparkles className="h-6 w-6 text-[var(--accent)]" />
            AI Assistant
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">Ask anything about your fleet, trips, costs, and operations.</p>
        </div>
        <Badge variant="purple" className="gap-1"><Sparkles className="h-3 w-3" />Live fleet insights</Badge>
      </div>

      <AIAssistantPanel context={context} />
    </div>
  );
}
