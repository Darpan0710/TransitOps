import { createClient } from "@/lib/supabase/server";
import { FuelContent, type FuelLogRow, type MonthlyFuelPoint, type VehicleFuelPoint } from "./fuel-content";
import { fallbackFuelLogs, fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function FuelPage() {
  const supabase = await createClient();

  const { data: fuelData } = await supabase
    .from("fuel_logs")
    .select("id,liters,cost,station,odometer_at,date,vehicle_id")
    .order("date", { ascending: false });

  const { data: vehiclesData } = await supabase.from("vehicles").select("id,reg_number").eq("is_deleted", false);

  const vehicles = Object.fromEntries(((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles).map((vehicle) => [vehicle.id, vehicle.reg_number]));

  const fuelLogs = ((fuelData?.length ? fuelData : fallbackFuelLogs) ?? fallbackFuelLogs).map((fuelLog) => ({
    id: fuelLog.id,
    vehicle: vehicles[fuelLog.vehicle_id] ?? "Unassigned",
    liters: Number(fuelLog.liters ?? 0),
    cost: Number(fuelLog.cost ?? 0),
    station: fuelLog.station,
    odometer_at: fuelLog.odometer_at ? Number(fuelLog.odometer_at) : null,
    date: fuelLog.date,
  })) as FuelLogRow[];

  const monthlyFuel: MonthlyFuelPoint[] = [
    { month: "Jan", cost: 6800, liters: 5230 },
    { month: "Feb", cost: 7200, liters: 5540 },
    { month: "Mar", cost: 6500, liters: 5000 },
    { month: "Apr", cost: 7800, liters: 6000 },
    { month: "May", cost: 7100, liters: 5460 },
    { month: "Jun", cost: 8200, liters: 6310 },
  ];

  const vehicleFuel: VehicleFuelPoint[] = [
    { vehicle: "TRK-001", cost: 4200, efficiency: 7.8 },
    { vehicle: "TRK-003", cost: 3800, efficiency: 8.2 },
    { vehicle: "TRK-012", cost: 5100, efficiency: 4.2 },
    { vehicle: "VAN-05", cost: 1200, efficiency: 12.4 },
    { vehicle: "TRK-015", cost: 4500, efficiency: 7.6 },
  ];

  return <FuelContent fuelLogs={fuelLogs} monthlyFuel={monthlyFuel} vehicleFuel={vehicleFuel} vehicles={((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as Array<{ id: string; reg_number: string }> } />;
}
