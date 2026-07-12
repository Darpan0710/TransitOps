"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  glowClass?: string;
  subtitle?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "text-[var(--primary)]",
  glowClass,
  subtitle,
  className,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 transition-all duration-200 card-hover",
        glowClass,
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[var(--muted-fg)]">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {(change || subtitle) && (
            <div className="flex items-center gap-2">
              {change && (
                <span
                  className={cn(
                    "inline-flex items-center text-xs font-medium",
                    changeType === "positive" && "text-emerald-600 dark:text-emerald-400",
                    changeType === "negative" && "text-red-600 dark:text-red-400",
                    changeType === "neutral" && "text-[var(--muted-fg)]"
                  )}
                >
                  {changeType === "positive" && "↑ "}
                  {changeType === "negative" && "↓ "}
                  {change}
                </span>
              )}
              {subtitle && (
                <span className="text-xs text-[var(--muted-fg)]">{subtitle}</span>
              )}
            </div>
          )}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--muted)]",
            iconColor
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {/* Decorative gradient orb */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[var(--primary)] opacity-[0.04] blur-2xl" />
    </motion.div>
  );
}

interface MetricCardProps {
  title: string;
  value: string | number;
  total?: string | number;
  percentage?: number;
  icon: LucideIcon;
  color: string;
  className?: string;
}

export function MetricCard({
  title,
  value,
  total,
  percentage,
  icon: Icon,
  color,
  className,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex items-center gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 transition-all duration-200 card-hover",
        className
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
          color
        )}
      >
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[var(--muted-fg)] truncate">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold">{value}</span>
          {total && (
            <span className="text-sm text-[var(--muted-fg)]">/ {total}</span>
          )}
        </div>
      </div>
      {percentage !== undefined && (
        <div className="text-right">
          <span className="text-lg font-semibold">{percentage}%</span>
        </div>
      )}
    </motion.div>
  );
}
