import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "info";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        variant === "info"
          ? "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/15 dark:bg-blue-900/30 dark:text-blue-300"
          : "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-300/60 dark:bg-slate-800 dark:text-slate-200",
        className,
      )}
      {...props}
    />
  );
}