"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface MaintenanceActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

const validTypes = ["Routine", "Repair", "Inspection", "Emergency"];

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function validateMaintenancePayload(formData: FormData): Record<string, string> | null {
  const errors: Record<string, string> = {};
  const vehicleId = getString(formData, "vehicle_id");
  const type = getString(formData, "type");
  const description = getString(formData, "description");
  const cost = parseNumber(getString(formData, "cost"));

  if (!vehicleId) errors.vehicle_id = "Vehicle is required.";
  if (!type || !validTypes.includes(type)) errors.type = "Please select a valid type.";
  if (!description) errors.description = "Description is required.";
  if (cost !== null && cost < 0) errors.cost = "Cost cannot be negative.";

  return Object.keys(errors).length > 0 ? errors : null;
}

export async function createMaintenance(_prevState: MaintenanceActionState, formData: FormData): Promise<MaintenanceActionState> {
  const errors = validateMaintenancePayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const supabase = await createClient();
  const payload = {
    vehicle_id: getString(formData, "vehicle_id"),
    type: getString(formData, "type") as (typeof validTypes)[number],
    description: getString(formData, "description"),
    cost: parseNumber(getString(formData, "cost")) ?? 0,
    vendor: getString(formData, "vendor") || null,
    is_active: true,
    notes: getString(formData, "notes") || null,
  };

  const { error } = await supabase.from("maintenance_logs").insert(payload).select().single();
  if (error) {
    return { success: false, message: error.message || "Unable to create maintenance record right now." };
  }

  revalidatePath("/maintenance");
  return { success: true, message: "Maintenance log created successfully." };
}

export async function updateMaintenance(_prevState: MaintenanceActionState, formData: FormData): Promise<MaintenanceActionState> {
  const errors = validateMaintenancePayload(formData);
  if (errors) {
    return { success: false, message: "Please correct the highlighted fields.", errors };
  }

  const maintenanceId = getString(formData, "maintenance_id");
  if (!maintenanceId) return { success: false, message: "Maintenance identifier is missing." };

  const supabase = await createClient();
  const payload = {
    vehicle_id: getString(formData, "vehicle_id"),
    type: getString(formData, "type") as (typeof validTypes)[number],
    description: getString(formData, "description"),
    cost: parseNumber(getString(formData, "cost")) ?? 0,
    vendor: getString(formData, "vendor") || null,
    notes: getString(formData, "notes") || null,
  };

  const { error } = await supabase.from("maintenance_logs").update(payload).eq("id", maintenanceId);
  if (error) {
    return { success: false, message: error.message || "Unable to update maintenance record right now." };
  }

  revalidatePath("/maintenance");
  return { success: true, message: "Maintenance log updated successfully." };
}

export async function completeMaintenance(_prevState: MaintenanceActionState, formData: FormData): Promise<MaintenanceActionState> {
  const maintenanceId = getString(formData, "maintenance_id");
  if (!maintenanceId) return { success: false, message: "Maintenance identifier is missing." };

  const supabase = await createClient();
  const { error } = await supabase.from("maintenance_logs").update({ is_active: false, closed_at: new Date().toISOString() }).eq("id", maintenanceId);
  if (error) {
    return { success: false, message: error.message || "Unable to complete maintenance right now." };
  }

  revalidatePath("/maintenance");
  return { success: true, message: "Maintenance completed successfully." };
}

export async function deleteMaintenance(_prevState: MaintenanceActionState, formData: FormData): Promise<MaintenanceActionState> {
  const maintenanceId = getString(formData, "maintenance_id");
  if (!maintenanceId) return { success: false, message: "Maintenance identifier is missing." };

  const supabase = await createClient();
  const { error } = await supabase.from("maintenance_logs").update({ is_active: false, closed_at: new Date().toISOString() }).eq("id", maintenanceId);
  if (error) {
    return { success: false, message: error.message || "Unable to remove maintenance right now." };
  }

  revalidatePath("/maintenance");
  return { success: true, message: "Maintenance removed successfully." };
}
