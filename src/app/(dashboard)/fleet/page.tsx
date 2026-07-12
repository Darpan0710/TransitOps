import { createClient } from "@/lib/supabase/server";
import { FleetContent, type FleetVehicle } from "./fleet-content";
import { fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function FleetPage() {
  const supabase = await createClient();

  const { data: vehiclesData } = await supabase
    .from("vehicles")
    .select("id,reg_number,name,type,max_load_capacity,odometer,acquisition_cost,status,year")
    .eq("is_deleted", false)
    .order("created_at", { ascending: false });

  const vehicles = ((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as FleetVehicle[];

  return <FleetContent vehicles={vehicles} />;
}
