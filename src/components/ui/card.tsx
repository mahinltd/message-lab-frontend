import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white transition-[border-color,box-shadow,transform] duration-150 dark:border-slate-800 dark:bg-slate-900",
        hover && "hover:border-slate-300 hover:shadow-sm motion-safe:hover:-translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}