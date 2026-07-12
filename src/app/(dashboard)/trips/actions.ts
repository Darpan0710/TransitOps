"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface TripActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

const validStatuses = ["Draft", "Dispatched", "Completed", "Cancelled"];

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function validateTripPayload(formData: FormData): Record<string, string> | null {
  const errors: Record<string, string> = {};
  const source = getString(formData, "source");
  const destination = getString(formData, "destination");
  const status = getString(formData, "status");
  const cargoWeight = parseNumber(getString(formData, "cargo_weight"));
  const plannedDistance = parseNumber(getString(formData, "planned_distance"));
  const revenue = parseNumber(getString(formData, "revenue"));

  if (!source) errors.source = "Source is required.";
  if (!destination) errors.destination = "Destination is required.";
  if (!status || !validStatuses.includes(status)) errors.status = "Please select a valid status.";
  if (cargoWeight !== null && cargoWeight < 0) errors.cargo_weight = "Cargo weight cannot be negative.";
  if (plannedDistance !== null && plannedDistance < 0) errors.planned_distance = "Planned distance cannot be negative.";
  if (revenue !== null && revenue < 0) errors.revenue = "Revenue cannot be negative.";

  return Object.keys(errors).length > 0 ? errors : null;
}

export async function createTrip(_prevState: TripActionState, formData: FormData): Promise<TripActionState> {
  const errors = validateTripPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const supabase = await createClient();
  const payload = {
    trip_number: getString(formData, "trip_number") || `TRIP-${Date.now()}`,
    source: getString(formData, "source"),
    destination: getString(formData, "destination"),
    vehicle_id: getString(formData, "vehicle_id") || null,
    driver_id: getString(formData, "driver_id") || null,
    cargo_description: getString(formData, "cargo_description") || null,
    cargo_weight: parseNumber(getString(formData, "cargo_weight")) ?? null,
    planned_distance: parseNumber(getString(formData, "planned_distance")) ?? null,
    revenue: parseNumber(getString(formData, "revenue")) ?? 0,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: getString(formData, "notes") || null,
    is_deleted: false,
  };

  const { error } = await supabase.from("trips").insert(payload).select().single();
  if (error) {
    return { success: false, message: error.message || "Unable to create trip right now." };
  }

  revalidatePath("/trips");
  return { success: true, message: "Trip created successfully." };
}

export async function updateTrip(_prevState: TripActionState, formData: FormData): Promise<TripActionState> {
  const errors = validateTripPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const tripId = getString(formData, "trip_id");
  if (!tripId) return { success: false, message: "Trip identifier is missing." };

  const supabase = await createClient();
  const payload = {
    source: getString(formData, "source"),
    destination: getString(formData, "destination"),
    vehicle_id: getString(formData, "vehicle_id") || null,
    driver_id: getString(formData, "driver_id") || null,
    cargo_description: getString(formData, "cargo_description") || null,
    cargo_weight: parseNumber(getString(formData, "cargo_weight")) ?? null,
    planned_distance: parseNumber(getString(formData, "planned_distance")) ?? null,
    revenue: parseNumber(getString(formData, "revenue")) ?? 0,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: getString(formData, "notes") || null,
  };

  const { error } = await supabase.from("trips").update(payload).eq("id", tripId).eq("is_deleted", false);
  if (error) {
    return { success: false, message: error.message || "Unable to update trip right now." };
  }

  revalidatePath("/trips");
  return { success: true, message: "Trip updated successfully." };
}

export async function updateTripStatus(_prevState: TripActionState, formData: FormData): Promise<TripActionState> {
  const tripId = getString(formData, "trip_id");
  const status = getString(formData, "status");
  if (!tripId) return { success: false, message: "Trip identifier is missing." };
  if (!status || !validStatuses.includes(status)) return { success: false, message: "Please select a valid status." };

  const supabase = await createClient();
  const { error } = await supabase.from("trips").update({ status }).eq("id", tripId).eq("is_deleted", false);
  if (error) {
    return { success: false, message: error.message || "Unable to update status right now." };
  }

  revalidatePath("/trips");
  return { success: true, message: "Trip status updated successfully." };
}

export async function deleteTrip(_prevState: TripActionState, formData: FormData): Promise<TripActionState> {
  const tripId = getString(formData, "trip_id");
  if (!tripId) return { success: false, message: "Trip identifier is missing." };

  const supabase = await createClient();
  const { error } = await supabase.from("trips").update({ is_deleted: true, status: "Cancelled" }).eq("id", tripId).eq("is_deleted", false);
  if (error) {
    return { success: false, message: error.message || "Unable to delete trip right now." };
  }

  revalidatePath("/trips");
  return { success: true, message: "Trip removed successfully." };
}
