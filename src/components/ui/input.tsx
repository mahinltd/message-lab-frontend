import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({ className, label, error, helperText, id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "w-full min-h-11 px-3.5 py-2.5 rounded-lg border bg-white text-slate-900 text-sm",
          "placeholder-slate-400 disabled:bg-slate-50 disabled:text-slate-500",
          "focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600",
          "transition-colors duration-150 hover:border-slate-400",
          error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "border-slate-300",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
      {!error && helperText && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
    </div>
  );
}