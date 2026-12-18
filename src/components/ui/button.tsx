import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap shrink-0 transition-[color,background-color,border-color,box-shadow,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer motion-safe:active:scale-[0.98]";

  const variants = {
    primary:
      "bg-slate-900 text-white hover:bg-blue-700 shadow-xs border border-slate-900 hover:border-blue-700",
    secondary:
      "bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700",
    outline:
      "border border-slate-300 bg-white text-slate-800 hover:border-slate-900 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200",
    ghost:
      "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100",
    danger:
      "bg-red-600 text-white hover:bg-red-700 shadow-xs border border-red-700/20 focus-visible:ring-red-600",
  };

  const sizes = {
    sm: "min-h-9 px-3.5 py-2 text-xs sm:text-sm",
    md: "min-h-10 px-4 py-2 text-sm",
    lg: "min-h-11 px-6 py-2.5 text-[15px]",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}