"use client";

import { MapPin, Route, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FleetMapPreviewProps {
  vehicles: Array<{
    id: string;
    name: string;
    status: string;
    location: string;
  }>;
}

export function FleetMapPreview({ vehicles }: FleetMapPreviewProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Fleet Map Preview</CardTitle>
            <CardDescription>Live operational hotspots across your network</CardDescription>
          </div>
          <Badge variant="info" className="gap-1">
            <MapPin className="h-3 w-3" />
            {vehicles.length} active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_45%),linear-gradient(135deg,_rgba(99,102,241,0.16),_transparent_60%)] p-4">
          <div className="absolute inset-0 bg-[linear-gradient(120deg,_transparent_0%,_transparent_45%,_rgba(255,255,255,0.06)_50%,_transparent_55%,_transparent_100%)]" />
          <div className="relative h-48 rounded-xl border border-white/10 bg-[var(--card-bg)]/70 p-4 backdrop-blur">
            <div className="absolute left-[18%] top-[24%] h-2.5 w-2.5 rounded-full bg-[var(--primary)] shadow-[0_0_0_6px_rgba(37,99,235,0.2)]" />
            <div className="absolute left-[62%] top-[32%] h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_6px_rgba(99,102,241,0.2)]" />
            <div className="absolute left-[40%] top-[62%] h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_0_6px_rgba(245,158,11,0.2)]" />
            <div className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-transparent via-[var(--border-color)] to-transparent" />
            <div className="absolute inset-x-8 bottom-10 h-10 rounded-full border border-dashed border-[var(--border-color)]" />
            <div className="absolute left-6 top-6 rounded-full bg-[var(--muted)] px-2 py-1 text-[10px] text-[var(--muted-fg)]">North Hub</div>
            <div className="absolute right-6 top-10 rounded-full bg-[var(--muted)] px-2 py-1 text-[10px] text-[var(--muted-fg)]">South Lane</div>
          </div>
          <div className="mt-4 space-y-2">
            {vehicles.slice(0, 3).map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)]/70 px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <Truck className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>{vehicle.name}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[var(--muted-fg)]">
                  <MapPin className="h-3 w-3" />
                  <span>{vehicle.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
