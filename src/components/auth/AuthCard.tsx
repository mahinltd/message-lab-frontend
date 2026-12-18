"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/layout/BrandLogo";

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthCard({ children, title, subtitle }: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[440px] mx-auto"
    >
      <div className="text-center mb-7">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <BrandLogo className="h-9 w-9 rounded-lg border border-slate-200 shadow-xs" />
          <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            MessageLab
          </span>
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-[0_18px_48px_-18px_rgba(8,12,21,0.12)] p-7 sm:p-9">
        <div className="mb-7 pb-5 border-b border-slate-100 dark:border-slate-800">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {children}
      </div>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6 leading-relaxed">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="text-blue-700 hover:text-blue-800 hover:underline font-medium">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-blue-700 hover:text-blue-800 hover:underline font-medium">
          Privacy Policy
        </Link>
      </p>
    </motion.div>
  );
}