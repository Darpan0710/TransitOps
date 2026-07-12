-- ============================================================
-- TransitOps — Demo RLS access for read-only dashboard pages
-- ============================================================

DO $$
BEGIN
  ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.vehicles DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.drivers DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.trips DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.maintenance_logs DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.fuel_logs DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.expenses DISABLE ROW LEVEL SECURITY;
  ALTER TABLE public.notifications DISABLE ROW LEVEL SECURITY;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND policyname = 'Demo can read profiles'
  ) THEN
    CREATE POLICY "Demo can read profiles"
      ON public.profiles
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'vehicles'
      AND policyname = 'Demo can read vehicles'
  ) THEN
    CREATE POLICY "Demo can read vehicles"
      ON public.vehicles
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'drivers'
      AND policyname = 'Demo can read drivers'
  ) THEN
    CREATE POLICY "Demo can read drivers"
      ON public.drivers
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'trips'
      AND policyname = 'Demo can read trips'
  ) THEN
    CREATE POLICY "Demo can read trips"
      ON public.trips
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'maintenance_logs'
      AND policyname = 'Demo can read maintenance logs'
  ) THEN
    CREATE POLICY "Demo can read maintenance logs"
      ON public.maintenance_logs
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'fuel_logs'
      AND policyname = 'Demo can read fuel logs'
  ) THEN
    CREATE POLICY "Demo can read fuel logs"
      ON public.fuel_logs
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'expenses'
      AND policyname = 'Demo can read expenses'
  ) THEN
    CREATE POLICY "Demo can read expenses"
      ON public.expenses
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'notifications'
      AND policyname = 'Demo can read notifications'
  ) THEN
    CREATE POLICY "Demo can read notifications"
      ON public.notifications
      FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;
END $$;
