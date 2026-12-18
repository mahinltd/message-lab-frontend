import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  iconBg?: string;
  iconColor?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  iconBg = "bg-slate-50",
  iconColor = "text-blue-700",
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 transition-colors duration-150 hover:border-slate-300">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs sm:text-sm font-medium text-slate-500">{label}</span>
        <div
          className={cn(
            "w-8 h-8 rounded-lg border border-slate-200/80 flex items-center justify-center shrink-0",
            iconBg
          )}
        >
          <Icon className={cn("w-4 h-4", iconColor)} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2.5">
        <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
          {value}
        </span>
        {trend && (
          <span className="text-xs font-semibold text-emerald-700 tabular-nums">{trend}</span>
        )}
      </div>
    </div>
  );
}