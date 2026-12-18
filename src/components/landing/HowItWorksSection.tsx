"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, Download, Link2, Send, ArrowRight } from "lucide-react";
import type { PageContent } from "@/types";

const steps = [
  {
    icon: UserPlus,
    tag: "Account Setup",
    title: "Create an Account",
    desc: "Register in seconds, verify your email, and open your web workspace.",
  },
  {
    icon: Download,
    tag: "Android 8.0+",
    title: "Install the App",
    desc: "Download the lightweight MessageLab Android app and enable SMS permission.",
  },
  {
    icon: Link2,
    tag: "QR or Code",
    title: "Connect Device",
    desc: "Scan the QR code from your dashboard to bind your Android phone securely.",
  },
  {
    icon: Send,
    tag: "Web & REST API",
    title: "Start Sending",
    desc: "Dispatch OTP codes, notices, and bulk campaigns straight through your SIM.",
  },
];

export function HowItWorksSection({ content }: { content: PageContent }) {
  const sectionTitle = content.pages.how_it_works_title?.title || "From signup to your first SMS in minutes";

  return (
    <section id="how-it-works" className="section-padding bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2 tabular-nums">
              02. Deployment Workflow
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {sectionTitle}
            </h2>
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <Link
              href="/download-apk"
              className="inline-flex items-center gap-1.5 text-slate-900 hover:text-blue-700 transition-colors"
            >
              Download APK <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors"
            >
              Read API Docs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Unified 4-Column Architectural Step Ledger */}
        <div className="rounded-2xl border border-slate-200 bg-white grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="p-6 sm:p-7 flex flex-col justify-between hover:bg-slate-50/70 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-2xl font-bold text-slate-300 tabular-nums">
                    0{i + 1}
                  </span>
                  <div className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-900">
                    <step.icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                {step.tag}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}