"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface DriverActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

const validStatuses = ["Available", "On Trip", "Off Duty", "Suspended"];

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseOptionalNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function validateDriverPayload(formData: FormData): Record<string, string> | null {
  const errors: Record<string, string> = {};
  const name = getString(formData, "name");
  const licenseNumber = getString(formData, "license_number");
  const licenseCategory = getString(formData, "license_category");
  const licenseExpiry = getString(formData, "license_expiry");
  const status = getString(formData, "status");
  const safetyScore = parseOptionalNumber(getString(formData, "safety_score"));

  if (!name) errors.name = "Full name is required.";
  if (!licenseNumber) errors.license_number = "License number is required.";
  if (!licenseCategory) errors.license_category = "License category is required.";
  if (!licenseExpiry) errors.license_expiry = "License expiry is required.";
  if (!status || !validStatuses.includes(status)) errors.status = "Please select a valid status.";
  if (safetyScore !== null && (safetyScore < 0 || safetyScore > 100)) {
    errors.safety_score = "Safety score must be between 0 and 100.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

function buildNotes(notes: string, assignedVehicle: string): string {
  const trimmed = assignedVehicle.trim();
  if (!trimmed) return notes;
  const prefix = `Assigned vehicle: ${trimmed}`;
  return notes ? `${notes}\n${prefix}` : prefix;
}

export async function createDriver(_prevState: DriverActionState, formData: FormData): Promise<DriverActionState> {
  const errors = validateDriverPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const supabase = await createClient();
  const payload = {
    name: getString(formData, "name"),
    email: getString(formData, "email") || null,
    phone: getString(formData, "phone") || null,
    license_number: getString(formData, "license_number"),
    license_category: getString(formData, "license_category"),
    license_expiry: getString(formData, "license_expiry"),
    safety_score: parseOptionalNumber(getString(formData, "safety_score")) ?? 100,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: buildNotes(getString(formData, "notes"), getString(formData, "assigned_vehicle")),
    is_deleted: false,
  };

  const { error } = await supabase.from("drivers").insert(payload).select().single();
  if (error) {
    return { success: false, message: error.message || "Unable to create driver right now." };
  }

  revalidatePath("/drivers");
  return { success: true, message: "Driver created successfully." };
}

export async function updateDriver(_prevState: DriverActionState, formData: FormData): Promise<DriverActionState> {
  const errors = validateDriverPayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const driverId = getString(formData, "driver_id");
  if (!driverId) {
    return { success: false, message: "Driver identifier is missing." };
  }

  const supabase = await createClient();
  const payload = {
    name: getString(formData, "name"),
    email: getString(formData, "email") || null,
    phone: getString(formData, "phone") || null,
    license_number: getString(formData, "license_number"),
    license_category: getString(formData, "license_category"),
    license_expiry: getString(formData, "license_expiry"),
    safety_score: parseOptionalNumber(getString(formData, "safety_score")) ?? 100,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: buildNotes(getString(formData, "notes"), getString(formData, "assigned_vehicle")),
  };

  const { error } = await supabase.from("drivers").update(payload).eq("id", driverId).eq("is_deleted", false);
  if (error) {
    return { success: false, message: error.message || "Unable to update driver right now." };
  }

  revalidatePath("/drivers");
  return { success: true, message: "Driver updated successfully." };
}

export async function deleteDriver(_prevState: DriverActionState, formData: FormData): Promise<DriverActionState> {
  const driverId = getString(formData, "driver_id");
  if (!driverId) {
    return { success: false, message: "Driver identifier is missing." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("drivers").update({ is_deleted: true, status: "Suspended" }).eq("id", driverId).eq("is_deleted", false);
  if (error) {
    return { success: false, message: error.message || "Unable to remove driver right now." };
  }

  revalidatePath("/drivers");
  return { success: true, message: "Driver removed successfully." };
}

export async function assignVehicleToDriver(_prevState: DriverActionState, formData: FormData): Promise<DriverActionState> {
  const driverId = getString(formData, "driver_id");
  const assignedVehicle = getString(formData, "assigned_vehicle");
  if (!driverId) {
    return { success: false, message: "Driver identifier is missing." };
  }
  if (!assignedVehicle) {
    return { success: false, message: "Please choose a vehicle to assign." };
  }

  const supabase = await createClient();
  const { data: driverData } = await supabase.from("drivers").select("notes").eq("id", driverId).eq("is_deleted", false).single();
  const nextNotes = buildNotes(driverData?.notes ?? "", assignedVehicle);
  const { error } = await supabase.from("drivers").update({ notes: nextNotes }).eq("id", driverId).eq("is_deleted", false);

  if (error) {
    return { success: false, message: error.message || "Unable to assign vehicle right now." };
  }

  revalidatePath("/drivers");
  return { success: true, message: "Vehicle assigned successfully." };
}
