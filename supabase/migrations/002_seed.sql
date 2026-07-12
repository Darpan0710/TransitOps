-- ============================================================
-- TransitOps — Demo Seed Data
-- Run after 001_schema.sql in the Supabase SQL Editor
-- ============================================================

-- Dispatcher profile seed (only when a matching Supabase auth user already exists)
DO $$
DECLARE
  dispatcher_user_id UUID;
BEGIN
  SELECT id INTO dispatcher_user_id
  FROM auth.users
  WHERE email = 'dispatcher@transitops.io'
  LIMIT 1;

  IF FOUND THEN
    INSERT INTO profiles (id, full_name, email, role, phone, created_at, updated_at)
    VALUES (
      dispatcher_user_id,
      'Aarav Sharma',
      'dispatcher@transitops.io',
      'dispatcher',
      '+91 98765 00001',
      NOW(),
      NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      full_name = EXCLUDED.full_name,
      email = EXCLUDED.email,
      role = EXCLUDED.role,
      phone = EXCLUDED.phone,
      updated_at = NOW();
  END IF;
END $$;

-- Vehicles (20)
INSERT INTO vehicles (id, reg_number, name, model, type, max_load_capacity, odometer, acquisition_cost, year, color, status, notes)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'TRK-001', 'Freightliner Cascadia', '2023', 'Truck', 22000, 145200, 145000, 2023, 'White', 'Available', 'Primary long-haul tractor'),
  ('22222222-2222-2222-2222-222222222222', 'TRK-003', 'Volvo VNL 860', '2022', 'Truck', 20000, 198400, 162000, 2022, 'Blue', 'On Trip', 'High-mileage interstate unit'),
  ('33333333-3333-3333-3333-333333333333', 'VAN-05', 'Mercedes Sprinter', '2024', 'Van', 3500, 32100, 52000, 2024, 'Silver', 'Available', 'Urban parcel delivery'),
  ('44444444-4444-4444-4444-444444444444', 'TRK-007', 'Kenworth T680', '2023', 'Truck', 24000, 167800, 155000, 2023, 'Black', 'In Shop', 'Scheduled service this week'),
  ('55555555-5555-5555-5555-555555555555', 'VAN-12', 'Ford Transit', '2023', 'Van', 2800, 54300, 38000, 2023, 'Grey', 'Available', 'Regional last-mile van'),
  ('66666666-6666-6666-6666-666666666666', 'TRK-009', 'Peterbilt 579', '2024', 'Truck', 23000, 89200, 170000, 2024, 'Red', 'On Trip', 'Priority freight lane'),
  ('77777777-7777-7777-7777-777777777777', 'PKP-02', 'Ram 3500', '2023', 'Pickup', 3200, 28700, 62000, 2023, 'White', 'Available', 'Support and utility runs'),
  ('88888888-8888-8888-8888-888888888888', 'TRK-012', 'International LT', '2022', 'Truck', 21000, 212000, 138000, 2022, 'Green', 'Available', 'Fuel-efficiency hotspot'),
  ('99999999-9999-9999-9999-999999999999', 'VAN-18', 'Chevrolet Express', '2024', 'Van', 2400, 15600, 35000, 2024, 'Blue', 'On Trip', 'Airport shuttle rotation'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'TRK-015', 'Mack Anthem', '2023', 'Truck', 25000, 178500, 158000, 2023, 'Yellow', 'Available', 'Heavy cargo operations'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'BUS-01', 'Blue Bird Vision', '2023', 'Bus', 12000, 67400, 95000, 2023, 'Yellow', 'Retired', 'Retired from active service'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'TRL-04', 'Great Dane Trailer', '2022', 'Trailer', 30000, 0, 42000, 2022, 'Silver', 'Available', 'Intermodal trailer pool'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'TRK-021', 'Scania S500', '2024', 'Truck', 26000, 48100, 188000, 2024, 'Orange', 'Available', 'New delivery for North corridor'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'VAN-22', 'Toyota HiAce', '2023', 'Van', 2600, 38200, 44000, 2023, 'White', 'Available', 'Urban sales distribution'),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'TRK-024', 'Mercedes Actros', '2022', 'Truck', 24000, 221600, 174000, 2022, 'Black', 'In Shop', 'Brake system inspection'),
  ('10101010-1010-1010-1010-101010101010', 'TRK-026', 'Tata Prima', '2023', 'Truck', 18000, 104500, 128000, 2023, 'Blue', 'On Trip', 'Regional FMCG lane'),
  ('12121212-1212-1212-1212-121212121212', 'VAN-27', 'Mahindra Supro', '2024', 'Van', 2100, 24100, 36000, 2024, 'Red', 'Available', 'Warehouse and cold-chain support'),
  ('13131313-1313-1313-1313-131313131313', 'TRK-028', 'Ashok Leyland 2820', '2023', 'Truck', 22000, 152400, 135000, 2023, 'Grey', 'Available', 'Highway reefer freight'),
  ('14141414-1414-1414-1414-141414141414', 'TRK-030', 'Volvo FMX', '2024', 'Truck', 25000, 73400, 182000, 2024, 'Silver', 'Available', 'Construction material logistics')
ON CONFLICT (reg_number) DO NOTHING;

-- Drivers (15)
INSERT INTO drivers (id, name, email, phone, license_number, license_category, license_expiry, safety_score, status, notes)
VALUES
  ('21111111-1111-1111-1111-111111111111', 'Raj Patel', 'raj.patel@transitops.io', '+91 98765 43210', 'DL-2023-001', 'HMV', '2026-08-15', 96.0, 'Available', 'Top-performing highway driver'),
  ('22111111-1111-1111-1111-111111111112', 'Arun Kumar', 'arun.kumar@transitops.io', '+91 98765 43211', 'DL-2023-002', 'HMV', '2026-12-20', 94.0, 'On Trip', 'Excellent compliance record'),
  ('23111111-1111-1111-1111-111111111113', 'Suresh Mehta', 'suresh.mehta@transitops.io', '+91 98765 43212', 'DL-2022-015', 'LMV', '2026-03-10', 92.0, 'Available', 'Urban fleet specialist'),
  ('24111111-1111-1111-1111-111111111114', 'Vikram Singh', 'vikram.singh@transitops.io', '+91 98765 43213', 'DL-2023-008', 'HMV', '2026-11-05', 91.0, 'On Trip', 'Preferred for premium freight'),
  ('25111111-1111-1111-1111-111111111115', 'Amit Roy', 'amit.roy@transitops.io', '+91 98765 43214', 'DL-2022-022', 'HMV', '2026-07-30', 88.0, 'Available', 'Reliable for regional runs'),
  ('26111111-1111-1111-1111-111111111116', 'Deepak Joshi', 'deepak.joshi@transitops.io', '+91 98765 43215', 'DL-2023-011', 'LMV', '2026-09-18', 87.0, 'Off Duty', 'Balanced route planning'),
  ('27111111-1111-1111-1111-111111111117', 'Alex Kumar', 'alex.kumar@transitops.io', '+91 98765 43216', 'DL-2022-030', 'HMV', '2025-07-19', 82.0, 'Available', 'Needs coaching on efficiency'),
  ('28111111-1111-1111-1111-111111111118', 'Ramesh Gupta', 'ramesh.gupta@transitops.io', '+91 98765 43217', 'DL-2021-045', 'HMV', '2025-02-28', 75.0, 'Suspended', 'License renewal pending'),
  ('29111111-1111-1111-1111-111111111119', 'Nikhil Rao', 'nikhil.rao@transitops.io', '+91 98765 43218', 'DL-2023-021', 'HMV', '2026-10-04', 95.0, 'Available', 'Fastest turnaround'),
  ('2a111111-1111-1111-1111-11111111111a', 'Priya Nair', 'priya.nair@transitops.io', '+91 98765 43219', 'DL-2023-022', 'LMV', '2026-06-12', 93.0, 'Available', 'Excellent with urban routes'),
  ('2b111111-1111-1111-1111-11111111111b', 'Kiran Verma', 'kiran.verma@transitops.io', '+91 98765 43220', 'DL-2022-033', 'HMV', '2026-04-08', 90.0, 'On Trip', 'Handles bulk freight well'),
  ('2c111111-1111-1111-1111-11111111111c', 'Mohan Das', 'mohan.das@transitops.io', '+91 98765 43221', 'DL-2023-031', 'HMV', '2026-09-22', 89.0, 'Available', 'Steady and efficient'),
  ('2d111111-1111-1111-1111-11111111111d', 'Sneha Kulkarni', 'sneha.kulkarni@transitops.io', '+91 98765 43222', 'DL-2023-032', 'LMV', '2026-08-21', 94.0, 'Off Duty', 'Strong customer handling'),
  ('2e111111-1111-1111-1111-11111111111e', 'Harish Bhatia', 'harish.bhatia@transitops.io', '+91 98765 43223', 'DL-2022-041', 'HMV', '2026-05-18', 88.0, 'Available', 'Preferred for night operations'),
  ('2f111111-1111-1111-1111-11111111111f', 'Neha Kapoor', 'neha.kapoor@transitops.io', '+91 98765 43224', 'DL-2023-042', 'LMV', '2026-10-10', 92.0, 'Available', 'Consistent fuel efficiency')
ON CONFLICT (license_number) DO NOTHING;

-- Trips (30)
INSERT INTO trips (id, trip_number, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, revenue, status, dispatched_at, completed_at, notes)
VALUES
  ('31111111-1111-1111-1111-111111111111', 'TRP-0148', 'Lucknow', 'Varanasi', '44444444-4444-4444-4444-444444444444', '28111111-1111-1111-1111-111111111118', 20000, 320, 0, 0, 'Draft', NULL, NULL, 'Pending assignment'),
  ('32111111-1111-1111-1111-111111111112', 'TRP-0149', 'Ahmedabad', 'Udaipur', '88888888-8888-8888-8888-888888888888', '27111111-1111-1111-1111-111111111117', 17200, 262, 248, 9800, 'Completed', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days', 'Fuel-efficiency review required'),
  ('33111111-1111-1111-1111-111111111113', 'TRP-0150', 'Pune', 'Mumbai', '99999999-9999-9999-9999-999999999999', '21111111-1111-1111-1111-111111111111', 1800, 150, 145, 0, 'Cancelled', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days', 'Route closed due to weather'),
  ('34111111-1111-1111-1111-111111111114', 'TRP-0151', 'Chennai', 'Kochi', '11111111-1111-1111-1111-111111111111', '26111111-1111-1111-1111-111111111116', 16500, 694, 682, 19600, 'Completed', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days', 'Smooth coastal run'),
  ('35111111-1111-1111-1111-111111111115', 'TRP-0152', 'Kolkata', 'Patna', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '25111111-1111-1111-1111-111111111115', 21000, 597, 588, 18200, 'Completed', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day', 'On-time delivery'),
  ('36111111-1111-1111-1111-111111111116', 'TRP-0153', 'Delhi', 'Jaipur', '33333333-3333-3333-3333-333333333333', '24111111-1111-1111-1111-111111111114', 3100, 281, 281, 6800, 'Dispatched', NOW() - INTERVAL '2 days', NULL, 'Current short-haul dispatch'),
  ('37111111-1111-1111-1111-111111111117', 'TRP-0154', 'Hyderabad', 'Pune', '66666666-6666-6666-6666-666666666666', '23111111-1111-1111-1111-111111111113', 19800, 562, 554, 15400, 'Completed', NOW() - INTERVAL '1 day', NOW() - INTERVAL '10 hours', 'High-priority cargo'),
  ('38111111-1111-1111-1111-111111111118', 'TRP-0155', 'Bangalore', 'Chennai', '55555555-5555-5555-5555-555555555555', '22111111-1111-1111-1111-111111111112', 2200, 346, 341, 8200, 'Completed', NOW() - INTERVAL '10 hours', NOW() - INTERVAL '4 hours', 'Excellent transit performance'),
  ('39111111-1111-1111-1111-111111111119', 'TRP-0156', 'Mumbai', 'Delhi', '22222222-2222-2222-2222-222222222222', '21111111-1111-1111-1111-111111111111', 18500, 1422, 1380, 28500, 'Dispatched', NOW() - INTERVAL '4 hours', NULL, 'Priority corridor run'),
  ('3a111111-1111-1111-1111-11111111111a', 'TRP-0157', 'Nagpur', 'Bhopal', 'dddddddd-dddd-dddd-dddd-dddddddddddd', '29111111-1111-1111-1111-111111111119', 11000, 540, 523, 14200, 'Completed', NOW() - INTERVAL '6 days', NOW() - INTERVAL '5 days', 'Fuel-efficient run'),
  ('3b111111-1111-1111-1111-11111111111b', 'TRP-0158', 'Coimbatore', 'Bangalore', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '2a111111-1111-1111-1111-11111111111a', 2400, 322, 315, 7600, 'Completed', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days', 'Short-haul EV-style van route'),
  ('3c111111-1111-1111-1111-11111111111c', 'TRP-0159', 'Noida', 'Ludhiana', '10101010-1010-1010-1010-101010101010', '2b111111-1111-1111-1111-11111111111b', 12000, 445, 438, 13400, 'Dispatched', NOW() - INTERVAL '2 hours', NULL, 'Northwest lane in progress'),
  ('3d111111-1111-1111-1111-11111111111d', 'TRP-0160', 'Surat', 'Vadodara', '12121212-1212-1212-1212-121212121212', '2c111111-1111-1111-1111-11111111111c', 2900, 144, 142, 5200, 'Completed', NOW() - INTERVAL '8 hours', NOW() - INTERVAL '6 hours', 'Last-mile groceries'),
  ('3e111111-1111-1111-1111-11111111111e', 'TRP-0161', 'Indore', 'Jaipur', '13131313-1313-1313-1313-131313131313', '2d111111-1111-1111-1111-11111111111d', 15000, 612, 598, 16750, 'Completed', NOW() - INTERVAL '7 days', NOW() - INTERVAL '6 days', 'Successful high-value delivery'),
  ('3f111111-1111-1111-1111-11111111111f', 'TRP-0162', 'Jodhpur', 'Udaipur', '14141414-1414-1414-1414-141414141414', '2e111111-1111-1111-1111-11111111111e', 17000, 470, 459, 12600, 'Dispatched', NOW() - INTERVAL '1 hour', NULL, 'Construction materials support'),
  ('40111111-1111-1111-1111-111111111111', 'TRP-0163', 'Amritsar', 'Chandigarh', '11111111-1111-1111-1111-111111111111', '2f111111-1111-1111-1111-11111111111f', 9000, 224, 218, 8700, 'Completed', NOW() - INTERVAL '10 days', NOW() - INTERVAL '9 days', 'Fast turnaround with strong margins'),
  ('41111111-1111-1111-1111-111111111112', 'TRP-0164', 'Bhubaneswar', 'Visakhapatnam', '22222222-2222-2222-2222-222222222222', '21111111-1111-1111-1111-111111111111', 14000, 471, 465, 15300, 'Completed', NOW() - INTERVAL '11 days', NOW() - INTERVAL '10 days', 'Improved route efficiency'),
  ('42111111-1111-1111-1111-111111111113', 'TRP-0165', 'Panjim', 'Mangaluru', '33333333-3333-3333-3333-333333333333', '22111111-1111-1111-1111-111111111112', 2600, 306, 302, 6400, 'Completed', NOW() - INTERVAL '12 days', NOW() - INTERVAL '11 days', 'Coastal route completed'),
  ('43111111-1111-1111-1111-111111111114', 'TRP-0166', 'Kanpur', 'Agra', '44444444-4444-4444-4444-444444444444', '23111111-1111-1111-1111-111111111113', 15000, 367, 359, 12400, 'Draft', NULL, NULL, 'Waiting for dispatch'),
  ('44111111-1111-1111-1111-111111111115', 'TRP-0167', 'Ranchi', 'Dhanbad', '55555555-5555-5555-5555-555555555555', '24111111-1111-1111-1111-111111111114', 7000, 220, 214, 7100, 'Completed', NOW() - INTERVAL '13 days', NOW() - INTERVAL '12 days', 'Short-haul mining support'),
  ('45111111-1111-1111-1111-111111111116', 'TRP-0168', 'Bengaluru', 'Mysuru', '66666666-6666-6666-6666-666666666666', '25111111-1111-1111-1111-111111111115', 5400, 180, 176, 5900, 'Completed', NOW() - INTERVAL '14 days', NOW() - INTERVAL '13 days', 'Express lane success'),
  ('46111111-1111-1111-1111-111111111117', 'TRP-0169', 'Gurgaon', 'Faridabad', '77777777-7777-7777-7777-777777777777', '26111111-1111-1111-1111-111111111116', 3200, 104, 101, 4600, 'Completed', NOW() - INTERVAL '15 days', NOW() - INTERVAL '14 days', 'City route finished'),
  ('47111111-1111-1111-1111-111111111118', 'TRP-0170', 'Mumbai', 'Pune', '88888888-8888-8888-8888-888888888888', '27111111-1111-1111-1111-111111111117', 9800, 210, 205, 8500, 'Dispatched', NOW() - INTERVAL '3 hours', NULL, 'Express corridor run'),
  ('48111111-1111-1111-1111-111111111119', 'TRP-0171', 'Delhi', 'Chandigarh', '99999999-9999-9999-9999-999999999999', '28111111-1111-1111-1111-111111111118', 9400, 265, 259, 9300, 'Cancelled', NOW() - INTERVAL '16 days', NOW() - INTERVAL '15 days', 'Customer rescheduled'),
  ('49111111-1111-1111-1111-11111111111a', 'TRP-0172', 'Ahmedabad', 'Rajkot', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '29111111-1111-1111-1111-111111111119', 7600, 240, 235, 6800, 'Completed', NOW() - INTERVAL '17 days', NOW() - INTERVAL '16 days', 'Reliable western corridor'),
  ('4a111111-1111-1111-1111-11111111111b', 'TRP-0173', 'Kolkata', 'Siliguri', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2a111111-1111-1111-1111-11111111111a', 12000, 620, 608, 16100, 'Completed', NOW() - INTERVAL '18 days', NOW() - INTERVAL '17 days', 'Long-haul eastern run'),
  ('4b111111-1111-1111-1111-11111111111c', 'TRP-0174', 'Hyderabad', 'Vijayawada', 'cccccccc-cccc-cccc-cccc-cccccccccccc', '2b111111-1111-1111-1111-11111111111b', 9000, 264, 260, 9100, 'Completed', NOW() - INTERVAL '19 days', NOW() - INTERVAL '18 days', 'Trailer delivery complete')
ON CONFLICT (trip_number) DO NOTHING;

-- Maintenance Logs (20)
INSERT INTO maintenance_logs (id, vehicle_id, type, description, cost, vendor, opened_at, closed_at, is_active, notes)
VALUES
  ('51111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'Routine', 'Oil change and filter replacement', 450, 'FleetCare Auto', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day', FALSE, 'Routine service completed'),
  ('52111111-1111-1111-1111-111111111112', '22222222-2222-2222-2222-222222222222', 'Inspection', 'DOT inspection and brake check', 350, 'SafeLine Services', NOW() - INTERVAL '6 days', NOW() - INTERVAL '5 days', FALSE, 'Passed inspection'),
  ('53111111-1111-1111-1111-111111111113', '33333333-3333-3333-3333-333333333333', 'Repair', 'Brake pad replacement and rotor resurfacing', 1200, 'BrakeMax Services', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days', FALSE, 'Resolved stopping issue'),
  ('54111111-1111-1111-1111-111111111114', '44444444-4444-4444-4444-444444444444', 'Routine', 'Scheduled maintenance and air filter change', 620, 'FleetCare Auto', NOW() - INTERVAL '3 days', NULL, TRUE, 'Vehicle is in shop'),
  ('55111111-1111-1111-1111-111111111115', '55555555-5555-5555-5555-555555555555', 'Repair', 'Battery replacement and wiring check', 780, 'VoltWorks', NOW() - INTERVAL '8 days', NOW() - INTERVAL '7 days', FALSE, 'Power issues resolved'),
  ('56111111-1111-1111-1111-111111111116', '66666666-6666-6666-6666-666666666666', 'Emergency', 'Transmission rebuild and diagnostics', 8500, 'PowerTrain Specialists', NOW() - INTERVAL '8 days', NOW() - INTERVAL '4 days', FALSE, 'Critical repair completed'),
  ('57111111-1111-1111-1111-111111111117', '77777777-7777-7777-7777-777777777777', 'Routine', 'AC service and cabin filter replacement', 220, 'CoolAir Fleet', NOW() - INTERVAL '11 days', NOW() - INTERVAL '10 days', FALSE, 'Maintenance completed'),
  ('58111111-1111-1111-1111-111111111118', '88888888-8888-8888-8888-888888888888', 'Repair', 'Fuel injector replacement for efficiency issue', 1800, 'DieselTech Pro', NOW() - INTERVAL '1 day', NULL, TRUE, 'AI flagged this unit'),
  ('59111111-1111-1111-1111-111111111119', '99999999-9999-9999-9999-999999999999', 'Routine', 'Tire rotation and alignment', 280, 'TireWorld', NOW() - INTERVAL '9 days', NOW() - INTERVAL '8 days', FALSE, 'Completed on time'),
  ('5a111111-1111-1111-1111-11111111111a', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Repair', 'Cooling system repair and coolant flush', 960, 'ThermoFleet', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days', FALSE, 'Resolved overheating'),
  ('5b111111-1111-1111-1111-11111111111b', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Inspection', 'Annual compliance inspection', 410, 'Inspection Hub', NOW() - INTERVAL '12 days', NOW() - INTERVAL '11 days', FALSE, 'Retired unit archived'),
  ('5c111111-1111-1111-1111-11111111111c', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Routine', 'Trailer brake adjustment', 320, 'RoadSafe Parts', NOW() - INTERVAL '7 days', NOW() - INTERVAL '6 days', FALSE, 'Completed successfully'),
  ('5d111111-1111-1111-1111-11111111111d', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Repair', 'Suspension repair after rough route', 1430, 'Suspension Works', NOW() - INTERVAL '6 days', NOW() - INTERVAL '5 days', FALSE, 'Stability restored'),
  ('5e111111-1111-1111-1111-11111111111e', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Routine', 'Oil and coolant service', 510, 'FleetCare Auto', NOW() - INTERVAL '10 days', NOW() - INTERVAL '9 days', FALSE, 'Routine service completed'),
  ('5f111111-1111-1111-1111-11111111111f', 'ffffffff-ffff-ffff-ffff-ffffffffffff', 'Routine', 'Brake system inspection and service', 590, 'FleetCare Auto', NOW() - INTERVAL '4 days', NULL, TRUE, 'Vehicle is in shop'),
  ('60111111-1111-1111-1111-111111111111', '10101010-1010-1010-1010-101010101010', 'Repair', 'Steering alignment and wheel balancing', 840, 'WheelWorks', NOW() - INTERVAL '7 days', NOW() - INTERVAL '6 days', FALSE, 'Resolved drift issue'),
  ('61111111-1111-1111-1111-111111111112', '12121212-1212-1212-1212-121212121212', 'Inspection', 'Safety inspection for cold-chain use', 310, 'SafeLine Services', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days', FALSE, 'Inspection passed'),
  ('62111111-1111-1111-1111-111111111113', '13131313-1313-1313-1313-131313131313', 'Routine', 'Filter replacement and engine inspection', 470, 'FleetCare Auto', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day', FALSE, 'No major issues found'),
  ('63111111-1111-1111-1111-111111111114', '14141414-1414-1414-1414-141414141414', 'Repair', 'Exhaust and turbo service', 1320, 'TurboTech', NOW() - INTERVAL '3 days', NULL, TRUE, 'Vehicle awaiting final check')
ON CONFLICT (id) DO NOTHING;

-- Fuel Logs (50)
INSERT INTO fuel_logs (id, vehicle_id, liters, cost, odometer_at, station, date)
VALUES
  ('71111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 120, 156, 145200, 'IndianOil Highway', CURRENT_DATE - 3),
  ('72111111-1111-1111-1111-111111111112', '11111111-1111-1111-1111-111111111111', 128, 167, 146000, 'HP Petroleum', CURRENT_DATE - 2),
  ('73111111-1111-1111-1111-111111111113', '11111111-1111-1111-1111-111111111111', 122, 159, 146500, 'Reliance Fuel', CURRENT_DATE - 1),
  ('74111111-1111-1111-1111-111111111114', '22222222-2222-2222-2222-222222222222', 95, 123.5, 198400, 'HP Petroleum', CURRENT_DATE - 4),
  ('75111111-1111-1111-1111-111111111115', '22222222-2222-2222-2222-222222222222', 102, 132.5, 199300, 'IndianOil Metro', CURRENT_DATE - 3),
  ('76111111-1111-1111-1111-111111111116', '33333333-3333-3333-3333-333333333333', 45, 58.5, 32100, 'BPCL City', CURRENT_DATE - 2),
  ('77111111-1111-1111-1111-111111111117', '33333333-3333-3333-3333-333333333333', 48, 62.4, 32500, 'IndianOil Express', CURRENT_DATE - 1),
  ('78111111-1111-1111-1111-111111111118', '44444444-4444-4444-4444-444444444444', 132, 171.6, 167800, 'Shell Express', CURRENT_DATE - 5),
  ('79111111-1111-1111-1111-111111111119', '44444444-4444-4444-4444-444444444444', 139, 180.7, 168100, 'IndianOil Highway', CURRENT_DATE - 4),
  ('7a111111-1111-1111-1111-11111111111a', '55555555-5555-5555-5555-555555555555', 38, 49.4, 54300, 'IndianOil Metro', CURRENT_DATE - 6),
  ('7b111111-1111-1111-1111-11111111111b', '55555555-5555-5555-5555-555555555555', 41, 53.3, 54800, 'BPCL Express', CURRENT_DATE - 5),
  ('7c111111-1111-1111-1111-11111111111c', '66666666-6666-6666-6666-666666666666', 110, 143, 89200, 'Shell Express', CURRENT_DATE - 7),
  ('7d111111-1111-1111-1111-11111111111d', '66666666-6666-6666-6666-666666666666', 115, 149.5, 90000, 'HP Petroleum', CURRENT_DATE - 6),
  ('7e111111-1111-1111-1111-11111111111e', '77777777-7777-7777-7777-777777777777', 54, 70.2, 28700, 'BPCL City', CURRENT_DATE - 8),
  ('7f111111-1111-1111-1111-11111111111f', '77777777-7777-7777-7777-777777777777', 58, 75.4, 29100, 'IndianOil Express', CURRENT_DATE - 7),
  ('80111111-1111-1111-1111-111111111111', '88888888-8888-8888-8888-888888888888', 145, 188.5, 212000, 'HP Highway', CURRENT_DATE - 9),
  ('81111111-1111-1111-1111-111111111112', '88888888-8888-8888-8888-888888888888', 150, 195, 213000, 'Reliance Fuel', CURRENT_DATE - 8),
  ('82111111-1111-1111-1111-111111111113', '99999999-9999-9999-9999-999999999999', 42, 54.6, 15600, 'BPCL Express', CURRENT_DATE - 10),
  ('83111111-1111-1111-1111-111111111114', '99999999-9999-9999-9999-999999999999', 46, 59.8, 16050, 'IndianOil Metro', CURRENT_DATE - 9),
  ('84111111-1111-1111-1111-111111111115', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 130, 169, 178500, 'Reliance Fuel', CURRENT_DATE - 11),
  ('85111111-1111-1111-1111-111111111116', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 136, 176.8, 179400, 'IndianOil Highway', CURRENT_DATE - 10),
  ('86111111-1111-1111-1111-111111111117', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 68, 88.4, 67400, 'BPCL City', CURRENT_DATE - 12),
  ('87111111-1111-1111-1111-111111111118', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 72, 93.6, 100, 'Shell Express', CURRENT_DATE - 13),
  ('88111111-1111-1111-1111-111111111119', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 112, 145.6, 48100, 'HP Petroleum', CURRENT_DATE - 14),
  ('89111111-1111-1111-1111-11111111111a', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 117, 152.1, 49050, 'IndianOil Highway', CURRENT_DATE - 13),
  ('8a111111-1111-1111-1111-11111111111b', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 40, 52, 38200, 'BPCL Express', CURRENT_DATE - 15),
  ('8b111111-1111-1111-1111-11111111111c', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 43, 55.9, 38800, 'IndianOil Metro', CURRENT_DATE - 14),
  ('8c111111-1111-1111-1111-11111111111d', 'ffffffff-ffff-ffff-ffff-ffffffffffff', 125, 162.5, 221600, 'Reliance Fuel', CURRENT_DATE - 16),
  ('8d111111-1111-1111-1111-11111111111e', 'ffffffff-ffff-ffff-ffff-ffffffffffff', 129, 167.7, 222400, 'Shell Express', CURRENT_DATE - 15),
  ('8e111111-1111-1111-1111-11111111111f', '10101010-1010-1010-1010-101010101010', 92, 119.6, 104500, 'IndianOil Highway', CURRENT_DATE - 17),
  ('90111111-1111-1111-1111-111111111111', '10101010-1010-1010-1010-101010101010', 97, 126.1, 105300, 'BPCL City', CURRENT_DATE - 16),
  ('91111111-1111-1111-1111-111111111112', '12121212-1212-1212-1212-121212121212', 34, 44.2, 24100, 'IndianOil Express', CURRENT_DATE - 18),
  ('92111111-1111-1111-1111-111111111113', '12121212-1212-1212-1212-121212121212', 37, 48.1, 24600, 'Reliance Fuel', CURRENT_DATE - 17),
  ('93111111-1111-1111-1111-111111111114', '13131313-1313-1313-1313-131313131313', 118, 153.4, 152400, 'HP Petroleum', CURRENT_DATE - 19),
  ('94111111-1111-1111-1111-111111111115', '13131313-1313-1313-1313-131313131313', 121, 157.3, 153200, 'IndianOil Metro', CURRENT_DATE - 18),
  ('95111111-1111-1111-1111-111111111116', '14141414-1414-1414-1414-141414141414', 108, 140.4, 73400, 'Shell Express', CURRENT_DATE - 20),
  ('96111111-1111-1111-1111-111111111117', '14141414-1414-1414-1414-141414141414', 113, 146.9, 74100, 'IndianOil Highway', CURRENT_DATE - 19)
ON CONFLICT (id) DO NOTHING;
