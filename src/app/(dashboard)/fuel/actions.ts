"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface FuelActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function validateFuelPayload(formData: FormData): Record<string, string> | null {
  const errors: Record<string, string> = {};
  const vehicleId = getString(formData, "vehicle_id");
  const liters = parseNumber(getString(formData, "liters"));
  const cost = parseNumber(getString(formData, "cost"));
  const date = getString(formData, "date");

  if (!vehicleId) errors.vehicle_id = "Vehicle is required.";
  if (liters === null || liters <= 0) errors.liters = "Liters must be greater than zero.";
  if (cost === null || cost <= 0) errors.cost = "Cost must be greater than zero.";
  if (!date) errors.date = "Date is required.";

  return Object.keys(errors).length > 0 ? errors : null;
}

export async function createFuelLog(_prevState: FuelActionState, formData: FormData): Promise<FuelActionState> {
  const errors = validateFuelPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const supabase = await createClient();
  const payload = {
    vehicle_id: getString(formData, "vehicle_id"),
    liters: parseNumber(getString(formData, "liters")) ?? 0,
    cost: parseNumber(getString(formData, "cost")) ?? 0,
    station: getString(formData, "station") || null,
    odometer_at: parseNumber(getString(formData, "odometer_at")) ?? null,
    date: getString(formData, "date"),
  };

  const { error } = await supabase.from("fuel_logs").insert(payload).select().single();
  if (error) {
    return { success: false, message: error.message || "Unable to create fuel record right now." };
  }

  revalidatePath("/fuel");
  return { success: true, message: "Fuel log created successfully." };
}

export async function updateFuelLog(_prevState: FuelActionState, formData: FormData): Promise<FuelActionState> {
  const errors = validateFuelPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const fuelId = getString(formData, "fuel_id");
  if (!fuelId) return { success: false, message: "Fuel log identifier is missing." };

  const supabase = await createClient();
  const payload = {
    vehicle_id: getString(formData, "vehicle_id"),
    liters: parseNumber(getString(formData, "liters")) ?? 0,
    cost: parseNumber(getString(formData, "cost")) ?? 0,
    station: getString(formData, "station") || null,
    odometer_at: parseNumber(getString(formData, "odometer_at")) ?? null,
    date: getString(formData, "date"),
  };

  const { error } = await supabase.from("fuel_logs").update(payload).eq("id", fuelId);
  if (error) {
    return { success: false, message: error.message || "Unable to update fuel record right now." };
  }

  revalidatePath("/fuel");
  return { success: true, message: "Fuel log updated successfully." };
}

export async function deleteFuelLog(_prevState: FuelActionState, formData: FormData): Promise<FuelActionState> {
  const fuelId = getString(formData, "fuel_id");
  if (!fuelId) return { success: false, message: "Fuel log identifier is missing." };

  const supabase = await createClient();
  const { error } = await supabase.from("fuel_logs").delete().eq("id", fuelId);
  if (error) {
    return { success: false, message: error.message || "Unable to delete fuel record right now." };
  }

  revalidatePath("/fuel");
  return { success: true, message: "Fuel log deleted successfully." };
}
