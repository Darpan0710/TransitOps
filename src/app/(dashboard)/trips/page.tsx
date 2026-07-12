import { createClient } from "@/lib/supabase/server";
import { TripsContent, type TripRow } from "./trips-content";
import { fallbackDrivers, fallbackTrips, fallbackVehicles } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function TripsPage() {
  const supabase = await createClient();

  const { data: tripsData } = await supabase
    .from("trips")
    .select("id,trip_number,source,destination,cargo_weight,planned_distance,revenue,status,vehicle_id,driver_id")
    .eq("is_deleted", false)
    .order("created_at", { ascending: false });

  const { data: driversData } = await supabase.from("drivers").select("id,name").eq("is_deleted", false);
  const { data: vehiclesData } = await supabase.from("vehicles").select("id,reg_number").eq("is_deleted", false);

  const drivers = ((driversData?.length ? driversData : fallbackDrivers) ?? fallbackDrivers) as Array<{ id: string; name: string }>;
  const vehicles = ((vehiclesData?.length ? vehiclesData : fallbackVehicles) ?? fallbackVehicles) as Array<{ id: string; reg_number: string }>;

  const trips = ((tripsData?.length ? tripsData : fallbackTrips) ?? fallbackTrips).map((trip) => ({
    id: trip.id,
    trip_number: trip.trip_number,
    source: trip.source,
    destination: trip.destination,
    cargo_weight: Number(trip.cargo_weight ?? 0),
    planned_distance: Number(trip.planned_distance ?? 0),
    revenue: Number(trip.revenue ?? 0),
    status: trip.status,
    driver: drivers.find((driver) => driver.id === trip.driver_id)?.name ?? "Unassigned",
    vehicle: vehicles.find((vehicle) => vehicle.id === trip.vehicle_id)?.reg_number ?? "Unassigned",
  })) as TripRow[];

  return <TripsContent trips={trips} drivers={drivers} vehicles={vehicles} />;
}
