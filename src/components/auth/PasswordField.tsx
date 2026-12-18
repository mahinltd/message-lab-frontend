"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordRequirement {
  label: string;
  test: (value: string) => boolean;
}

const requirements: PasswordRequirement[] = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: (v) => /[a-z]/.test(v) },
  { label: "One number", test: (v) => /[0-9]/.test(v) },
];

interface PasswordFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  error?: string;
  showRequirements?: boolean;
  autoComplete?: string;
}

export function PasswordField({
  id,
  label,
  placeholder,
  value = "",
  onChange,
  onBlur,
  error,
  showRequirements = false,
  autoComplete = "current-password",
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const showHints = showRequirements && isFocused && value.length > 0;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            onBlur?.();
          }}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={cn(
            "w-full min-h-11 px-3.5 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 pr-12",
            "focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600",
            "transition-colors duration-150 text-sm hover:border-slate-400",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-slate-300 dark:border-slate-700"
          )}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
          tabIndex={-1}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
        </button>
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
          <X className="w-3 h-3" />
          {error}
        </p>
      )}

      {showHints && (
        <div className="mt-3 space-y-1.5">
          {requirements.map((req) => {
            const passed = req.test(value);
            return (
              <div key={req.label} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-150",
                    passed
                      ? "bg-emerald-100 dark:bg-emerald-900/30"
                      : "bg-slate-100 dark:bg-slate-800"
                  )}
                >
                  {passed ? (
                    <Check className="w-2.5 h-2.5 text-emerald-700 dark:text-emerald-400" />
                  ) : (
                    <X className="w-2.5 h-2.5 text-slate-400 dark:text-slate-500" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs transition-colors duration-150",
                    passed
                      ? "text-emerald-700 dark:text-emerald-400 font-medium"
                      : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  {req.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}