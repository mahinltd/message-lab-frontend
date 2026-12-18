import React from "react";
import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  offline: "bg-slate-100 text-slate-700 ring-slate-500/20",
  paused: "bg-amber-50 text-amber-800 ring-amber-600/20",
  disabled: "bg-red-50 text-red-800 ring-red-600/20",
  suspended: "bg-red-50 text-red-800 ring-red-600/20",
  completed: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  processing: "bg-blue-50 text-blue-800 ring-blue-600/20",
  queued: "bg-slate-100 text-slate-700 ring-slate-500/20",
  partially_failed: "bg-amber-50 text-amber-800 ring-amber-600/20",
  failed: "bg-red-50 text-red-800 ring-red-600/20",
  cancelled: "bg-slate-100 text-slate-600 ring-slate-500/20",
  sent: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  pending: "bg-amber-50 text-amber-800 ring-amber-600/20",
  under_review: "bg-blue-50 text-blue-800 ring-blue-600/20",
  approved: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  rejected: "bg-red-50 text-red-800 ring-red-600/20",
  expired: "bg-slate-100 text-slate-600 ring-slate-500/20",
  revoked: "bg-red-50 text-red-800 ring-red-600/20",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const label = status.replace(/_/g, " ");
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium capitalize ring-1 ring-inset whitespace-nowrap",
        styles[status] || styles.queued,
        className
      )}
    >
      {label}
    </span>
  );
}