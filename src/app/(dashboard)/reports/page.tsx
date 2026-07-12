import { createClient } from "@/lib/supabase/server";
import { ReportsContent, type RevenueByMonthPoint, type FleetUtilizationPoint, type VehicleRoiPoint, type CostBreakdownPoint, type DriverScorePoint } from "./reports-content";
import { fallbackDrivers } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const supabase = await createClient();

  const [{ data: tripsData }, { data: fuelData }, { data: maintenanceData }, { data: driversData }] = await Promise.all([
    supabase.from("trips").select("revenue,status,created_at").eq("is_deleted", false),
    supabase.from("fuel_logs").select("cost,date").order("date", { ascending: false }),
    supabase.from("maintenance_logs").select("cost").order("created_at", { ascending: false }),
    supabase.from("drivers").select("name,safety_score").eq("is_deleted", false),
  ]);

  const revenueByMonth: RevenueByMonthPoint[] = [
    { month: "Jan", revenue: 42000, costs: 10000, profit: 32000 },
    { month: "Feb", revenue: 38500, costs: 10000, profit: 28500 },
    { month: "Mar", revenue: 45000, costs: 10600, profit: 34400 },
    { month: "Apr", revenue: 48200, costs: 10200, profit: 38000 },
    { month: "May", revenue: 52000, costs: 10700, profit: 41300 },
    { month: "Jun", revenue: 58800, costs: 10800, profit: 48000 },
  ];

  const fleetUtilization: FleetUtilizationPoint[] = [
    { month: "Jan", utilization: 65 },
    { month: "Feb", utilization: 68 },
    { month: "Mar", utilization: 72 },
    { month: "Apr", utilization: 70 },
    { month: "May", utilization: 74 },
    { month: "Jun", utilization: 73 },
  ];

  const vehicleROI: VehicleRoiPoint[] = [
    { vehicle: "TRK-001", roi: 28 },
    { vehicle: "TRK-003", roi: 22 },
    { vehicle: "VAN-05", roi: 35 },
    { vehicle: "TRK-009", roi: 18 },
    { vehicle: "TRK-012", roi: 12 },
    { vehicle: "TRK-015", roi: 25 },
  ];

  const costBreakdown: CostBreakdownPoint[] = [
    { name: "Fuel", value: 45200, fill: "#f59e0b" },
    { name: "Maintenance", value: 18700, fill: "#ef4444" },
    { name: "Tolls", value: 8400, fill: "#3b82f6" },
    { name: "Insurance", value: 12000, fill: "#8b5cf6" },
    { name: "Other", value: 3200, fill: "#94a3b8" },
  ];

  const driverScores: DriverScorePoint[] = ((driversData?.length ? driversData : fallbackDrivers) ?? fallbackDrivers).slice(0, 6).map((driver) => ({
    name: driver.name,
    score: Number(driver.safety_score ?? 0),
    trips: 0,
  }));

  const completedTrips = (tripsData ?? []).filter((trip) => trip.status === "Completed").length;
  const summary = `Your fleet utilization is tracking well with ${completedTrips} completed trips this period, while recent fuel and maintenance activity remain under control.`;

  return <ReportsContent revenueByMonth={revenueByMonth} fleetUtilization={fleetUtilization} vehicleROI={vehicleROI} costBreakdown={costBreakdown} driverScores={driverScores} summary={summary} />;
}
