import { createClient } from "@/lib/supabase/server";
import { AnalyticsContent, type TrendPoint } from "./analytics-content";
import { fallbackFuelLogs, fallbackTrips } from "@/lib/supabase/fallbacks";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const supabase = await createClient();

  const { data: fuelData } = await supabase.from("fuel_logs").select("cost,liters");
  const { data: tripsData } = await supabase.from("trips").select("revenue").eq("is_deleted", false);

  const trendData: TrendPoint[] = [
    { month: "Jan", efficiency: 7.8, utilization: 65, revenue: 42 },
    { month: "Feb", efficiency: 7.6, utilization: 68, revenue: 38 },
    { month: "Mar", efficiency: 8.1, utilization: 72, revenue: 45 },
    { month: "Apr", efficiency: 8.3, utilization: 70, revenue: 48 },
    { month: "May", efficiency: 8.0, utilization: 74, revenue: 52 },
    { month: "Jun", efficiency: 8.4, utilization: 73, revenue: 59 },
  ];

  return <AnalyticsContent trendData={trendData} />;
}
