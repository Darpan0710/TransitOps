import { createClient } from "@/lib/supabase/server";
import { MaintenanceContent, type MaintenanceLogRow } from "./maintenance-content";
import { fallbackMaintenanceLogs, fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function MaintenancePage() {
  const supabase = await createClient();

  const { data: maintenanceData } = await supabase
    .from("maintenance_logs")
    .select("id,type,description,cost,vendor,opened_at,closed_at,is_active,vehicle_id")
    .order("opened_at", { ascending: false });

  const { data: vehiclesData } = await supabase.from("vehicles").select("id,reg_number").eq("is_deleted", false);

  const vehicles = Object.fromEntries(((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles).map((vehicle) => [vehicle.id, vehicle.reg_number]));

  const maintenanceLogs = ((maintenanceData?.length ? maintenanceData : fallbackMaintenanceLogs) ?? fallbackMaintenanceLogs).map((maintenanceLog) => ({
    id: maintenanceLog.id,
    vehicle: vehicles[maintenanceLog.vehicle_id] ?? "Unassigned",
    type: maintenanceLog.type,
    description: maintenanceLog.description,
    cost: Number(maintenanceLog.cost ?? 0),
    vendor: maintenanceLog.vendor,
    opened_at: maintenanceLog.opened_at,
    closed_at: maintenanceLog.closed_at,
    is_active: maintenanceLog.is_active,
  })) as MaintenanceLogRow[];

  return <MaintenanceContent maintenanceLogs={maintenanceLogs} vehicles={((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as Array<{ id: string; reg_number: string }> } />;
}
