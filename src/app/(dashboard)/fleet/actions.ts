"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface FleetActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

const validVehicleTypes = ["Truck", "Van", "Pickup", "Trailer", "Bus", "Car"];
const validStatuses = ["Available", "On Trip", "In Shop", "Retired"];

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseOptionalNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseNumber(value: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function validateVehiclePayload(formData: FormData): Record<string, string> | null {
  const errors: Record<string, string> = {};

  const regNumber = getString(formData, "reg_number");
  const name = getString(formData, "name");
  const type = getString(formData, "type");
  const status = getString(formData, "status");
  const maxLoadCapacity = parseNumber(getString(formData, "max_load_capacity"));
  const odometer = parseOptionalNumber(getString(formData, "odometer"));
  const acquisitionCost = parseOptionalNumber(getString(formData, "acquisition_cost"));
  const year = parseOptionalNumber(getString(formData, "year"));

  if (!regNumber) {
    errors.reg_number = "Registration number is required.";
  }

  if (!name) {
    errors.name = "Vehicle name is required.";
  }

  if (!type || !validVehicleTypes.includes(type)) {
    errors.type = "Please select a valid vehicle type.";
  }

  if (!status || !validStatuses.includes(status)) {
    errors.status = "Please select a valid status.";
  }

  if (maxLoadCapacity === null || maxLoadCapacity <= 0) {
    errors.max_load_capacity = "Max load capacity must be greater than zero.";
  }

  if (odometer !== null && odometer < 0) {
    errors.odometer = "Odometer cannot be negative.";
  }

  if (acquisitionCost !== null && acquisitionCost < 0) {
    errors.acquisition_cost = "Acquisition cost cannot be negative.";
  }

  if (year !== null && (year < 1900 || year > 2100)) {
    errors.year = "Year must be between 1900 and 2100.";
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

export async function createVehicle(_prevState: FleetActionState, formData: FormData): Promise<FleetActionState> {
  const errors = validateVehiclePayload(formData);
  if (errors) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors,
    };
  }

  const supabase = await createClient();
  const payload = {
    reg_number: getString(formData, "reg_number"),
    name: getString(formData, "name"),
    model: getString(formData, "name"),
    type: getString(formData, "type") as (typeof validVehicleTypes)[number],
    max_load_capacity: parseNumber(getString(formData, "max_load_capacity")) ?? 0,
    odometer: parseOptionalNumber(getString(formData, "odometer")) ?? 0,
    acquisition_cost: parseOptionalNumber(getString(formData, "acquisition_cost")) ?? 0,
    year: parseOptionalNumber(getString(formData, "year")) ?? null,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: getString(formData, "notes"),
    is_deleted: false,
  };

  const { error } = await supabase.from("vehicles").insert(payload).select().single();

  if (error) {
    return {
      success: false,
      message: error.message || "Unable to create vehicle right now.",
    };
  }

  revalidatePath("/fleet");

  return {
    success: true,
    message: "Vehicle created successfully.",
  };
}

export async function updateVehicle(_prevState: FleetActionState, formData: FormData): Promise<FleetActionState> {
  const errors = validateVehiclePayload(formData);
  if (errors) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors,
    };
  }

  const vehicleId = getString(formData, "vehicle_id");
  if (!vehicleId) {
    return {
      success: false,
      message: "Vehicle identifier is missing.",
    };
  }

  const supabase = await createClient();
  const payload = {
    reg_number: getString(formData, "reg_number"),
    name: getString(formData, "name"),
    model: getString(formData, "name"),
    type: getString(formData, "type") as (typeof validVehicleTypes)[number],
    max_load_capacity: parseNumber(getString(formData, "max_load_capacity")) ?? 0,
    odometer: parseOptionalNumber(getString(formData, "odometer")) ?? 0,
    acquisition_cost: parseOptionalNumber(getString(formData, "acquisition_cost")) ?? 0,
    year: parseOptionalNumber(getString(formData, "year")) ?? null,
    status: getString(formData, "status") as (typeof validStatuses)[number],
    notes: getString(formData, "notes"),
  };

  const { error } = await supabase.from("vehicles").update(payload).eq("id", vehicleId).eq("is_deleted", false);

  if (error) {
    return {
      success: false,
      message: error.message || "Unable to update vehicle right now.",
    };
  }

  revalidatePath("/fleet");

  return {
    success: true,
    message: "Vehicle updated successfully.",
  };
}

export async function deleteVehicle(_prevState: FleetActionState, formData: FormData): Promise<FleetActionState> {
  const vehicleId = getString(formData, "vehicle_id");
  if (!vehicleId) {
    return {
      success: false,
      message: "Vehicle identifier is missing.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("vehicles")
    .update({
      is_deleted: true,
      status: "Retired",
    })
    .eq("id", vehicleId)
    .eq("is_deleted", false);

  if (error) {
    return {
      success: false,
      message: error.message || "Unable to delete vehicle right now.",
    };
  }

  revalidatePath("/fleet");

  return {
    success: true,
    message: "Vehicle deleted successfully.",
  };
}
