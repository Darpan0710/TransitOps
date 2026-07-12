-- ============================================================
-- TransitOps — Seed Data
-- Run after 001_schema.sql in Supabase SQL Editor
-- ============================================================

-- Vehicles (12 vehicles)
INSERT INTO vehicles (reg_number, name, model, type, max_load_capacity, odometer, acquisition_cost, year, status) VALUES
  ('TRK-001', 'Freightliner Cascadia', '2023', 'Truck', 22000, 145200, 145000, 2023, 'Available'),
  ('TRK-003', 'Volvo VNL 860', '2022', 'Truck', 20000, 198400, 162000, 2022, 'On Trip'),
  ('VAN-05', 'Mercedes Sprinter', '2024', 'Van', 3500, 32100, 52000, 2024, 'Available'),
  ('TRK-007', 'Kenworth T680', '2023', 'Truck', 24000, 167800, 155000, 2023, 'In Shop'),
  ('VAN-12', 'Ford Transit', '2023', 'Van', 2800, 54300, 38000, 2023, 'Available'),
  ('TRK-009', 'Peterbilt 579', '2024', 'Truck', 23000, 89200, 170000, 2024, 'On Trip'),
  ('PKP-02', 'Ram 3500', '2023', 'Pickup', 3200, 28700, 62000, 2023, 'Available'),
  ('TRK-012', 'International LT', '2022', 'Truck', 21000, 212000, 138000, 2022, 'Available'),
  ('VAN-18', 'Chevrolet Express', '2024', 'Van', 2400, 15600, 35000, 2024, 'On Trip'),
  ('TRK-015', 'Mack Anthem', '2023', 'Truck', 25000, 178500, 158000, 2023, 'Available'),
  ('BUS-01', 'Blue Bird Vision', '2023', 'Bus', 12000, 67400, 95000, 2023, 'Retired'),
  ('TRL-04', 'Great Dane Trailer', '2022', 'Trailer', 30000, 0, 42000, 2022, 'Available');

-- Drivers (8 drivers)
INSERT INTO drivers (name, email, phone, license_number, license_category, license_expiry, safety_score, status) VALUES
  ('Raj Patel', 'raj@example.com', '+91 98765 43210', 'DL-2023-001', 'HMV', '2026-08-15', 96, 'Available'),
  ('Arun Kumar', 'arun@example.com', '+91 98765 43211', 'DL-2023-002', 'HMV', '2025-12-20', 94, 'On Trip'),
  ('Suresh Mehta', 'suresh@example.com', '+91 98765 43212', 'DL-2022-015', 'LMV', '2026-03-10', 92, 'Available'),
  ('Vikram Singh', 'vikram@example.com', '+91 98765 43213', 'DL-2023-008', 'HMV', '2026-11-05', 91, 'On Trip'),
  ('Amit Roy', 'amit@example.com', '+91 98765 43214', 'DL-2022-022', 'HMV', '2025-07-30', 88, 'Available'),
  ('Deepak Joshi', 'deepak@example.com', '+91 98765 43215', 'DL-2023-011', 'LMV', '2026-09-18', 87, 'Off Duty'),
  ('Alex Kumar', 'alex@example.com', '+91 98765 43216', 'DL-2022-030', 'HMV', '2025-07-19', 82, 'Available'),
  ('Ramesh Gupta', 'ramesh@example.com', '+91 98765 43217', 'DL-2021-045', 'HMV', '2025-02-28', 75, 'Suspended');

-- Trips (use subqueries to get vehicle/driver IDs)
INSERT INTO trips (trip_number, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, revenue, status, dispatched_at, completed_at) VALUES
  ('TRP-0148', 'Lucknow', 'Varanasi',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-007'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2021-045'),
    20000, 320, 0, 'Draft', NULL, NULL),
  ('TRP-0149', 'Ahmedabad', 'Udaipur',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-012'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2022-030'),
    17200, 262, 9800, 'Completed', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days'),
  ('TRP-0150', 'Pune', 'Mumbai',
    (SELECT id FROM vehicles WHERE reg_number = 'VAN-18'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2023-001'),
    1800, 150, 0, 'Cancelled', NOW() - INTERVAL '3 days', NULL),
  ('TRP-0151', 'Chennai', 'Kochi',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-001'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2023-011'),
    16500, 694, 19600, 'Completed', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days'),
  ('TRP-0152', 'Kolkata', 'Patna',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-015'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2022-022'),
    21000, 597, 18200, 'Completed', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day'),
  ('TRP-0153', 'Delhi', 'Jaipur',
    (SELECT id FROM vehicles WHERE reg_number = 'VAN-05'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2023-008'),
    3100, 281, 6800, 'Dispatched', NOW() - INTERVAL '2 days', NULL),
  ('TRP-0154', 'Hyderabad', 'Pune',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-009'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2022-015'),
    19800, 562, 15400, 'Completed', NOW() - INTERVAL '1 day', NOW() - INTERVAL '10 hours'),
  ('TRP-0155', 'Bangalore', 'Chennai',
    (SELECT id FROM vehicles WHERE reg_number = 'VAN-12'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2023-002'),
    2200, 346, 8200, 'Completed', NOW() - INTERVAL '10 hours', NOW() - INTERVAL '4 hours'),
  ('TRP-0156', 'Mumbai', 'Delhi',
    (SELECT id FROM vehicles WHERE reg_number = 'TRK-003'),
    (SELECT id FROM drivers WHERE license_number = 'DL-2023-001'),
    18500, 1422, 28500, 'Dispatched', NOW() - INTERVAL '4 hours', NULL);

-- Maintenance Logs
INSERT INTO maintenance_logs (vehicle_id, type, description, cost, vendor, opened_at, closed_at, is_active) VALUES
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-007'), 'Routine', 'Oil change and filter replacement', 450, 'FleetCare Auto', NOW() - INTERVAL '2 days', NULL, TRUE),
  ((SELECT id FROM vehicles WHERE reg_number = 'VAN-12'), 'Repair', 'Brake pad replacement and rotor resurfacing', 1200, 'BrakeMax Services', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days', FALSE),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-003'), 'Inspection', 'Annual DOT inspection and compliance check', 350, 'DOT Inspections Inc', NOW() - INTERVAL '6 days', NOW() - INTERVAL '6 days', FALSE),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-009'), 'Emergency', 'Transmission failure — full rebuild required', 8500, 'PowerTrain Specialists', NOW() - INTERVAL '8 days', NOW() - INTERVAL '4 days', FALSE),
  ((SELECT id FROM vehicles WHERE reg_number = 'VAN-05'), 'Routine', 'Tire rotation and alignment', 280, 'TireWorld', NOW() - INTERVAL '9 days', NOW() - INTERVAL '9 days', FALSE),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-012'), 'Repair', 'Fuel injector replacement — low fuel efficiency flagged by AI', 1800, 'DieselTech Pro', NOW() - INTERVAL '1 day', NULL, TRUE),
  ((SELECT id FROM vehicles WHERE reg_number = 'PKP-02'), 'Routine', 'AC system recharge and cabin filter', 220, 'CoolAir Fleet', NOW() - INTERVAL '11 days', NOW() - INTERVAL '11 days', FALSE);

-- Fuel Logs
INSERT INTO fuel_logs (vehicle_id, liters, cost, odometer_at, station, date) VALUES
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-001'), 120, 156, 145200, 'IndianOil Highway', CURRENT_DATE),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-003'), 95, 123.5, 198400, 'HP Petroleum', CURRENT_DATE - 1),
  ((SELECT id FROM vehicles WHERE reg_number = 'VAN-05'), 45, 58.5, 32100, 'BPCL City', CURRENT_DATE - 1),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-009'), 110, 143, 89200, 'Shell Express', CURRENT_DATE - 2),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-015'), 130, 169, 178500, 'Reliance Fuel', CURRENT_DATE - 2),
  ((SELECT id FROM vehicles WHERE reg_number = 'VAN-12'), 38, 49.4, 54300, 'IndianOil Metro', CURRENT_DATE - 3),
  ((SELECT id FROM vehicles WHERE reg_number = 'TRK-012'), 145, 188.5, 212000, 'HP Highway', CURRENT_DATE - 4),
  ((SELECT id FROM vehicles WHERE reg_number = 'VAN-18'), 42, 54.6, 15600, 'BPCL Express', CURRENT_DATE - 4);
