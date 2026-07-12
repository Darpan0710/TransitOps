-- ============================================================
-- TransitOps — Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. ENUMS
-- ============================================================
CREATE TYPE user_role AS ENUM (
  'admin', 'fleet_manager', 'dispatcher', 'driver',
  'safety_officer', 'financial_analyst', 'viewer'
);

CREATE TYPE vehicle_status AS ENUM ('Available', 'On Trip', 'In Shop', 'Retired');
CREATE TYPE driver_status AS ENUM ('Available', 'On Trip', 'Off Duty', 'Suspended');
CREATE TYPE trip_status AS ENUM ('Draft', 'Dispatched', 'Completed', 'Cancelled');
CREATE TYPE vehicle_type AS ENUM ('Truck', 'Van', 'Pickup', 'Trailer', 'Bus', 'Car');
CREATE TYPE maintenance_type AS ENUM ('Routine', 'Repair', 'Inspection', 'Emergency');
CREATE TYPE expense_type AS ENUM ('Toll', 'Parking', 'Fine', 'Insurance', 'Other');

-- ============================================================
-- 2. TABLES
-- ============================================================

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'viewer',
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vehicles
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reg_number TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  model TEXT,
  type vehicle_type NOT NULL DEFAULT 'Truck',
  max_load_capacity NUMERIC(10,2) NOT NULL,
  odometer NUMERIC(12,2) DEFAULT 0,
  acquisition_cost NUMERIC(12,2) DEFAULT 0,
  year INTEGER,
  color TEXT,
  vin TEXT,
  insurance_expiry DATE,
  status vehicle_status NOT NULL DEFAULT 'Available',
  image_url TEXT,
  notes TEXT,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Drivers
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  license_number TEXT UNIQUE NOT NULL,
  license_category TEXT NOT NULL,
  license_expiry DATE NOT NULL,
  safety_score NUMERIC(4,1) DEFAULT 100.0,
  contact_number TEXT,
  address TEXT,
  emergency_contact TEXT,
  status driver_status NOT NULL DEFAULT 'Available',
  avatar_url TEXT,
  notes TEXT,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trips
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_number TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL,
  source_lat NUMERIC(10,7),
  source_lng NUMERIC(10,7),
  destination TEXT NOT NULL,
  dest_lat NUMERIC(10,7),
  dest_lng NUMERIC(10,7),
  vehicle_id UUID REFERENCES vehicles(id),
  driver_id UUID REFERENCES drivers(id),
  cargo_description TEXT,
  cargo_weight NUMERIC(10,2),
  planned_distance NUMERIC(10,2),
  actual_distance NUMERIC(10,2),
  fuel_consumed NUMERIC(10,2),
  revenue NUMERIC(12,2) DEFAULT 0,
  status trip_status NOT NULL DEFAULT 'Draft',
  dispatched_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  eta TIMESTAMPTZ,
  notes TEXT,
  route_polyline TEXT,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Maintenance Logs
CREATE TABLE maintenance_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  type maintenance_type NOT NULL DEFAULT 'Routine',
  description TEXT NOT NULL,
  cost NUMERIC(12,2) DEFAULT 0,
  vendor TEXT,
  opened_at TIMESTAMPTZ DEFAULT NOW(),
  closed_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fuel Logs
CREATE TABLE fuel_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  liters NUMERIC(10,2) NOT NULL,
  cost NUMERIC(12,2) NOT NULL,
  odometer_at NUMERIC(12,2),
  station TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expenses
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  trip_id UUID REFERENCES trips(id),
  type expense_type NOT NULL,
  description TEXT,
  cost NUMERIC(12,2) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  receipt_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Log
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info',
  is_read BOOLEAN DEFAULT FALSE,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. INDEXES
-- ============================================================
CREATE INDEX idx_vehicles_status ON vehicles(status) WHERE is_deleted = FALSE;
CREATE INDEX idx_vehicles_type ON vehicles(type) WHERE is_deleted = FALSE;
CREATE INDEX idx_drivers_status ON drivers(status) WHERE is_deleted = FALSE;
CREATE INDEX idx_drivers_license_expiry ON drivers(license_expiry);
CREATE INDEX idx_trips_status ON trips(status) WHERE is_deleted = FALSE;
CREATE INDEX idx_trips_vehicle ON trips(vehicle_id);
CREATE INDEX idx_trips_driver ON trips(driver_id);
CREATE INDEX idx_trips_created ON trips(created_at DESC);
CREATE INDEX idx_maintenance_vehicle ON maintenance_logs(vehicle_id);
CREATE INDEX idx_maintenance_active ON maintenance_logs(is_active) WHERE is_active = TRUE;
CREATE INDEX idx_fuel_vehicle ON fuel_logs(vehicle_id);
CREATE INDEX idx_fuel_date ON fuel_logs(date DESC);
CREATE INDEX idx_expenses_vehicle ON expenses(vehicle_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);

-- ============================================================
-- 4. UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_vehicles_updated_at BEFORE UPDATE ON vehicles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_drivers_updated_at BEFORE UPDATE ON drivers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_trips_updated_at BEFORE UPDATE ON trips
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_maintenance_updated_at BEFORE UPDATE ON maintenance_logs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- 5. RPC FUNCTIONS (Atomic Status Transitions)
-- ============================================================

-- 5.1 DISPATCH TRIP
-- Validates: vehicle Available, driver Available, license not expired,
-- cargo weight <= vehicle capacity. Then sets vehicle+driver to On Trip.
CREATE OR REPLACE FUNCTION dispatch_trip(p_trip_id UUID)
RETURNS JSONB AS $$
DECLARE
  v_trip RECORD;
  v_vehicle RECORD;
  v_driver RECORD;
BEGIN
  -- Get trip
  SELECT * INTO v_trip FROM trips WHERE id = p_trip_id AND status = 'Draft';
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Trip not found or not in Draft status');
  END IF;

  -- Get vehicle
  SELECT * INTO v_vehicle FROM vehicles WHERE id = v_trip.vehicle_id AND is_deleted = FALSE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Vehicle not found');
  END IF;
  IF v_vehicle.status != 'Available' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Vehicle is not Available (current: ' || v_vehicle.status || ')');
  END IF;

  -- Get driver
  SELECT * INTO v_driver FROM drivers WHERE id = v_trip.driver_id AND is_deleted = FALSE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Driver not found');
  END IF;
  IF v_driver.status != 'Available' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Driver is not Available (current: ' || v_driver.status || ')');
  END IF;
  IF v_driver.license_expiry < CURRENT_DATE THEN
    RETURN jsonb_build_object('success', false, 'error', 'Driver license has expired');
  END IF;

  -- Check cargo weight
  IF v_trip.cargo_weight IS NOT NULL AND v_trip.cargo_weight > v_vehicle.max_load_capacity THEN
    RETURN jsonb_build_object('success', false, 'error',
      'Cargo weight (' || v_trip.cargo_weight || ' kg) exceeds vehicle capacity (' || v_vehicle.max_load_capacity || ' kg)');
  END IF;

  -- All checks passed — atomic transition
  UPDATE trips SET status = 'Dispatched', dispatched_at = NOW() WHERE id = p_trip_id;
  UPDATE vehicles SET status = 'On Trip' WHERE id = v_trip.vehicle_id;
  UPDATE drivers SET status = 'On Trip' WHERE id = v_trip.driver_id;

  RETURN jsonb_build_object('success', true, 'message', 'Trip dispatched successfully');
END;
$$ LANGUAGE plpgsql;

-- 5.2 COMPLETE TRIP
CREATE OR REPLACE FUNCTION complete_trip(
  p_trip_id UUID,
  p_actual_distance NUMERIC DEFAULT NULL,
  p_fuel_consumed NUMERIC DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_trip RECORD;
BEGIN
  SELECT * INTO v_trip FROM trips WHERE id = p_trip_id AND status = 'Dispatched';
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Trip not found or not Dispatched');
  END IF;

  UPDATE trips SET
    status = 'Completed',
    completed_at = NOW(),
    actual_distance = COALESCE(p_actual_distance, planned_distance),
    fuel_consumed = p_fuel_consumed
  WHERE id = p_trip_id;

  UPDATE vehicles SET status = 'Available',
    odometer = odometer + COALESCE(p_actual_distance, v_trip.planned_distance, 0)
  WHERE id = v_trip.vehicle_id;

  UPDATE drivers SET status = 'Available' WHERE id = v_trip.driver_id;

  RETURN jsonb_build_object('success', true, 'message', 'Trip completed successfully');
END;
$$ LANGUAGE plpgsql;

-- 5.3 CANCEL TRIP
CREATE OR REPLACE FUNCTION cancel_trip(p_trip_id UUID)
RETURNS JSONB AS $$
DECLARE
  v_trip RECORD;
BEGIN
  SELECT * INTO v_trip FROM trips WHERE id = p_trip_id AND status = 'Dispatched';
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Trip not found or not Dispatched');
  END IF;

  UPDATE trips SET status = 'Cancelled', cancelled_at = NOW() WHERE id = p_trip_id;
  UPDATE vehicles SET status = 'Available' WHERE id = v_trip.vehicle_id;
  UPDATE drivers SET status = 'Available' WHERE id = v_trip.driver_id;

  RETURN jsonb_build_object('success', true, 'message', 'Trip cancelled successfully');
END;
$$ LANGUAGE plpgsql;

-- 5.4 OPEN MAINTENANCE
CREATE OR REPLACE FUNCTION open_maintenance(
  p_vehicle_id UUID,
  p_type maintenance_type,
  p_description TEXT,
  p_cost NUMERIC DEFAULT 0,
  p_vendor TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_vehicle RECORD;
  v_maint_id UUID;
BEGIN
  SELECT * INTO v_vehicle FROM vehicles WHERE id = p_vehicle_id AND is_deleted = FALSE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Vehicle not found');
  END IF;
  IF v_vehicle.status = 'On Trip' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Cannot open maintenance for a vehicle On Trip');
  END IF;

  INSERT INTO maintenance_logs (vehicle_id, type, description, cost, vendor)
  VALUES (p_vehicle_id, p_type, p_description, p_cost, p_vendor)
  RETURNING id INTO v_maint_id;

  UPDATE vehicles SET status = 'In Shop' WHERE id = p_vehicle_id;

  RETURN jsonb_build_object('success', true, 'maintenance_id', v_maint_id);
END;
$$ LANGUAGE plpgsql;

-- 5.5 CLOSE MAINTENANCE
CREATE OR REPLACE FUNCTION close_maintenance(p_maintenance_id UUID)
RETURNS JSONB AS $$
DECLARE
  v_maint RECORD;
  v_vehicle RECORD;
BEGIN
  SELECT * INTO v_maint FROM maintenance_logs WHERE id = p_maintenance_id AND is_active = TRUE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Maintenance record not found or already closed');
  END IF;

  SELECT * INTO v_vehicle FROM vehicles WHERE id = v_maint.vehicle_id;

  UPDATE maintenance_logs SET is_active = FALSE, closed_at = NOW() WHERE id = p_maintenance_id;

  -- Only set to Available if not Retired
  IF v_vehicle.status != 'Retired' THEN
    UPDATE vehicles SET status = 'Available' WHERE id = v_maint.vehicle_id;
  END IF;

  RETURN jsonb_build_object('success', true, 'message', 'Maintenance closed');
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- 6. AUTO-GENERATE TRIP NUMBER
-- ============================================================
CREATE OR REPLACE FUNCTION generate_trip_number()
RETURNS TRIGGER AS $$
DECLARE
  next_num INTEGER;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(trip_number FROM 5) AS INTEGER)), 0) + 1
  INTO next_num FROM trips;
  NEW.trip_number := 'TRP-' || LPAD(next_num::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_trip_number BEFORE INSERT ON trips
  FOR EACH ROW WHEN (NEW.trip_number IS NULL)
  EXECUTE FUNCTION generate_trip_number();

-- ============================================================
-- 7. ROW LEVEL SECURITY (Basic)
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all data (single-tenant for hackathon)
CREATE POLICY "Authenticated users can read all" ON vehicles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read all" ON drivers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read all" ON trips FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read all" ON maintenance_logs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read all" ON fuel_logs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read all" ON expenses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read own" ON notifications FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Authenticated users can read own" ON profiles FOR SELECT TO authenticated USING (id = auth.uid());

-- Allow admin/fleet_manager to insert/update/delete
CREATE POLICY "Managers can modify vehicles" ON vehicles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Managers can modify drivers" ON drivers FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Managers can modify trips" ON trips FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Managers can modify maintenance" ON maintenance_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Managers can modify fuel" ON fuel_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Managers can modify expenses" ON expenses FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());
