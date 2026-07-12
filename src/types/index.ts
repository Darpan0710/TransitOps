// ============================================================
// TransitOps — TypeScript Type Definitions
// ============================================================

// ---- User & Auth ----
export type UserRole =
  | "admin"
  | "fleet_manager"
  | "dispatcher"
  | "driver"
  | "safety_officer"
  | "financial_analyst"
  | "viewer";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

// ---- Vehicles ----
export type VehicleType = "Truck" | "Van" | "Pickup" | "Trailer" | "Bus" | "Car";
export type VehicleStatus = "Available" | "On Trip" | "In Shop" | "Retired";

export interface Vehicle {
  id: string;
  reg_number: string;
  name: string;
  model?: string;
  type: VehicleType;
  max_load_capacity: number;
  odometer: number;
  acquisition_cost: number;
  year?: number;
  color?: string;
  vin?: string;
  insurance_expiry?: string;
  status: VehicleStatus;
  image_url?: string;
  notes?: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  // Computed / joined
  total_trips?: number;
  total_distance?: number;
  total_fuel_cost?: number;
  total_maintenance_cost?: number;
}

// ---- Drivers ----
export type DriverStatus = "Available" | "On Trip" | "Off Duty" | "Suspended";

export interface Driver {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  license_number: string;
  license_category: string;
  license_expiry: string;
  safety_score: number;
  contact_number?: string;
  address?: string;
  emergency_contact?: string;
  status: DriverStatus;
  avatar_url?: string;
  notes?: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  // Computed
  total_trips?: number;
  total_distance?: number;
}

// ---- Trips ----
export type TripStatus = "Draft" | "Dispatched" | "Completed" | "Cancelled";

export interface Trip {
  id: string;
  trip_number: string;
  source: string;
  source_lat?: number;
  source_lng?: number;
  destination: string;
  dest_lat?: number;
  dest_lng?: number;
  vehicle_id?: string;
  driver_id?: string;
  cargo_description?: string;
  cargo_weight?: number;
  planned_distance?: number;
  actual_distance?: number;
  fuel_consumed?: number;
  revenue: number;
  status: TripStatus;
  dispatched_at?: string;
  completed_at?: string;
  cancelled_at?: string;
  eta?: string;
  notes?: string;
  route_polyline?: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  // Joined
  vehicle?: Vehicle;
  driver?: Driver;
}

// ---- Maintenance ----
export type MaintenanceType = "Routine" | "Repair" | "Inspection" | "Emergency";

export interface MaintenanceLog {
  id: string;
  vehicle_id: string;
  type: MaintenanceType;
  description: string;
  cost: number;
  vendor?: string;
  opened_at: string;
  closed_at?: string;
  is_active: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
  // Joined
  vehicle?: Vehicle;
}

// ---- Fuel ----
export interface FuelLog {
  id: string;
  vehicle_id: string;
  liters: number;
  cost: number;
  odometer_at?: number;
  station?: string;
  date: string;
  created_at: string;
  // Joined
  vehicle?: Vehicle;
}

// ---- Expenses ----
export type ExpenseType = "Toll" | "Parking" | "Fine" | "Insurance" | "Other";

export interface Expense {
  id: string;
  vehicle_id: string;
  trip_id?: string;
  type: ExpenseType;
  description?: string;
  cost: number;
  date: string;
  receipt_url?: string;
  created_at: string;
  // Joined
  vehicle?: Vehicle;
}

// ---- Notifications ----
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  is_read: boolean;
  link?: string;
  created_at: string;
}

// ---- Dashboard ----
export interface DashboardKPIs {
  total_vehicles: number;
  available_vehicles: number;
  on_trip_vehicles: number;
  in_maintenance_vehicles: number;
  retired_vehicles: number;
  total_drivers: number;
  available_drivers: number;
  on_duty_drivers: number;
  active_trips: number;
  completed_trips: number;
  total_revenue: number;
  total_fuel_cost: number;
  total_maintenance_cost: number;
  fleet_utilization: number;
  avg_fuel_efficiency: number;
}

// ---- AI ----
export interface AIMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: {
    type?: "fleet_summary" | "trip_parse" | "report_chat" | "recommendation";
    data?: Record<string, unknown>;
  };
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: "info" | "warning" | "success" | "danger";
  icon: string;
  action?: string;
  actionHref?: string;
  created_at: string;
}

// ---- Charts ----
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

// ---- Table ----
export interface TableFilter {
  id: string;
  label: string;
  options: { label: string; value: string }[];
}

// ---- Audit ----
export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id?: string;
  old_data?: Record<string, unknown>;
  new_data?: Record<string, unknown>;
  ip_address?: string;
  created_at: string;
  user?: UserProfile;
}
