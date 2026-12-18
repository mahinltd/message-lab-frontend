"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  Smartphone,
  CreditCard,
  Settings,
  Send,
  Terminal,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: MessageSquare, label: "Campaigns", active: false },
  { icon: Smartphone, label: "Devices", active: false },
  { icon: CreditCard, label: "Billing", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const stats = [
  { label: "Delivered (24h)", value: "1,247", delta: "98.5% rate" },
  { label: "Queued Jobs", value: "38", delta: "SIM 1 active" },
  { label: "Avg. Dispatch", value: "1.4s", delta: "Direct carrier" },
];

const campaigns = [
  { name: "Student OTP Verification", route: "SIM 1 · GP", recipients: "142", status: "Completed", statusTone: "text-emerald-700" },
  { name: "Batch Admission Notice", route: "SIM 1 · GP", recipients: "38", status: "Processing", statusTone: "text-blue-700" },
  { name: "Monthly Fee Reminder", route: "SIM 2 · Robi", recipients: "64", status: "Queued", statusTone: "text-slate-600" },
];

export function DashboardMockup() {
  const [view, setView] = useState<"console" | "api">("console");

  return (
    <div className="relative mx-auto w-full">
      <div className="rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-18px_rgba(8,12,21,0.14)] overflow-hidden">
        {/* Window Chrome + Mode Switch */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            </div>
            <span className="hidden sm:inline-block ml-2 font-mono text-[11px] text-slate-500 truncate">
              app.messagelab.tech
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Preview mode"
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/70 border border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "console"}
              onClick={() => setView("console")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === "console"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Console
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "api"}
              onClick={() => setView("api")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === "api"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Terminal className="w-3 h-3" />
              REST API
            </button>
          </div>
        </div>

        {view === "console" ? (
          <div className="flex min-h-[348px]">
            {/* Dark Obsidian Navigation Rail */}
            <div className="hidden sm:flex w-44 flex-col border-r border-slate-800 bg-slate-950 p-3.5 text-slate-300 shrink-0">
              <div className="flex items-center gap-2 px-2 pb-3.5 mb-3 border-b border-slate-800">
                <BrandLogo className="h-6 w-6 rounded-md" />
                <span className="text-xs font-bold tracking-tight text-white">MessageLab</span>
              </div>
              <div className="space-y-1 flex-1">
                {sidebarItems.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs transition-colors ${
                      item.active
                        ? "bg-blue-700 text-white font-semibold"
                        : "text-slate-400 font-medium"
                    }`}
                  >
                    <item.icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-800 px-2 text-[11px] text-slate-400">
                <p className="font-medium text-slate-200 truncate">Pixel 7 Gateway</p>
                <p className="font-mono text-[10px] text-emerald-400 mt-0.5">Connected · SIM 1</p>
              </div>
            </div>

            {/* Workspace Surface */}
            <div className="flex-1 p-4 sm:p-5 bg-white text-left flex flex-col justify-between min-w-0">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                      Campaigns &amp; OTP Dispatch
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      Direct Android SIM routing · Real-time receipts
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <Send className="w-3 h-3" /> Send SMS
                  </div>
                </div>

                {/* Unified 3-Cell Telemetry Bar */}
                <div className="grid grid-cols-3 rounded-lg border border-slate-200 divide-x divide-slate-200 bg-slate-50/60 mb-4">
                  {stats.map((s) => (
                    <div key={s.label} className="p-3 min-w-0">
                      <p className="text-[11px] text-slate-500 truncate">{s.label}</p>
                      <p className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
                        {s.value}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                        {s.delta}
                      </p>
                    </div>
                  ))}
                </div>

                {/* High-Density Campaign Table */}
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="grid grid-cols-12 px-3.5 py-2 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                    <span className="col-span-6">Campaign</span>
                    <span className="col-span-3 hidden sm:block">Route</span>
                    <span className="col-span-3 sm:col-span-1 text-right">Qty</span>
                    <span className="col-span-3 sm:col-span-2 text-right">Status</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {campaigns.map((c) => (
                      <div
                        key={c.name}
                        className="grid grid-cols-12 items-center px-3.5 py-2.5 text-xs"
                      >
                        <span className="col-span-6 font-medium text-slate-900 truncate pr-2">
                          {c.name}
                        </span>
                        <span className="col-span-3 hidden sm:block font-mono text-[11px] text-slate-500 truncate">
                          {c.route}
                        </span>
                        <span className="col-span-3 sm:col-span-1 text-right font-mono tabular-nums text-slate-600">
                          {c.recipients}
                        </span>
                        <span className={`col-span-3 sm:col-span-2 text-right font-semibold ${c.statusTone}`}>
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  Webhook callbacks verified
                </span>
                <span className="font-mono text-slate-400">HTTPS TLS 1.3</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-950 text-slate-200 p-5 sm:p-6 min-h-[348px] flex flex-col justify-between text-left font-mono text-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">POST /api/v1/sms/send</span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                  202 Accepted <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <pre className="overflow-x-auto leading-relaxed text-[12px] text-slate-200">
{`curl -X POST https://api.messagelab.tech/api/v1/sms/send \\
  -H "Authorization: Bearer ml_live_98f2...a41c" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+8801711000000",
    "message": "Your verification code is 482910.",
    "simSlot": 1
  }'`}
              </pre>
            </div>
            <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3.5 text-[11.5px] leading-relaxed">
              <p className="text-slate-400 mb-1">Response Payload</p>
              <code className="text-emerald-300">
                {`{ "success": true, "campaignId": "cmp_01JQ7X9K", "queued": 1, "gateway": "Pixel 7 · SIM 1" }`}
              </code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}