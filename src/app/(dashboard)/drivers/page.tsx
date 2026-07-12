import { createClient } from "@/lib/supabase/server";
import { DriversContent, type DriverRow } from "./drivers-content";
import { fallbackDrivers, fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function DriversPage() {
  const supabase = await createClient();

  const { data: driversData } = await supabase
    .from("drivers")
    .select("id,name,email,license_number,license_category,license_expiry,safety_score,status")
    .eq("is_deleted", false)
    .order("created_at", { ascending: false });

  const tripsData = await supabase.from("trips").select("driver_id").eq("is_deleted", false);
  const { data: vehiclesData } = await supabase.from("vehicles").select("id,reg_number").eq("is_deleted", false);

  const drivers = ((driversData?.length ? driversData : fallbackDrivers) ?? fallbackDrivers).map((driver) => {
    const totalTrips = (tripsData.data ?? []).filter((trip) => trip.driver_id === driver.id).length;
    return {
      ...driver,
      total_trips: totalTrips,
    } as DriverRow;
  });

  const vehicles = ((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as Array<{ id: string; reg_number: string }>;

  return <DriversContent drivers={drivers} vehicles={vehicles} />;
}
