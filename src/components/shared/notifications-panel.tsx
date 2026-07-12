"use client";

import { useMemo } from "react";
import { Bell, AlertTriangle, CheckCircle2, Clock3, Sparkles, Truck, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  createdAt: string;
  unread?: boolean;
}

interface NotificationsPanelProps {
  items: NotificationItem[];
}

export function NotificationsPanel({ items }: NotificationsPanelProps) {
  const sortedItems = useMemo(() => [...items].sort((a, b) => Number(b.unread ?? false) - Number(a.unread ?? false)), [items]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Operations Feed</CardTitle>
            <CardDescription>Live alerts and follow-ups for your fleet team</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Bell className="h-3 w-3" />
            {sortedItems.filter((item) => item.unread).length} new
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedItems.map((item) => (
            <div key={item.id} className={cn("rounded-xl border p-3", item.unread ? "border-[var(--primary)]/25 bg-[var(--muted)]" : "border-[var(--border-color)]") }>
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <div className={cn("mt-0.5 rounded-full p-1.5", item.type === "warning" && "bg-amber-500/10 text-amber-600", item.type === "success" && "bg-emerald-500/10 text-emerald-600", item.type === "error" && "bg-rose-500/10 text-rose-600", item.type === "info" && "bg-blue-500/10 text-blue-600")}>
                    {item.type === "warning" && <AlertTriangle className="h-3.5 w-3.5" />}
                    {item.type === "success" && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {item.type === "error" && <AlertTriangle className="h-3.5 w-3.5" />}
                    {item.type === "info" && <Sparkles className="h-3.5 w-3.5" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--muted-fg)]">{item.message}</p>
                  </div>
                </div>
                {item.unread && <Badge variant="info" className="text-[10px]">New</Badge>}
              </div>
              <div className="mt-3 flex items-center gap-4 text-[10px] text-[var(--muted-fg)]">
                <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" />{item.createdAt}</span>
                {item.title.includes("Maintenance") ? <span className="flex items-center gap-1"><Wrench className="h-3 w-3" />Maintenance</span> : null}
                {item.title.includes("Trip") ? <span className="flex items-center gap-1"><Truck className="h-3 w-3" />Trip</span> : null}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
