"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Send, Smartphone, CreditCard, MessageSquare, ArrowRight, Plus, Loader2, Info,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { SmsService } from "@/lib/sms";
import { DeviceService } from "@/lib/device";
import { BillingService } from "@/lib/billing";
import { SmsCampaign, Device } from "@/types";
import { timeAgo } from "@/lib/utils";

export default function DashboardOverview() {
  const [campaigns, setCampaigns] = useState<SmsCampaign[]>([]);
  const [devices, setDevices] = useState<Device[]>([]);
  const [planName, setPlanName] = useState("Free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [campRes, devRes, subRes] = await Promise.all([
          SmsService.getCampaigns(1, 5),
          DeviceService.getDevices(),
          BillingService.getSubscription().catch(() => null),
        ]);
        setCampaigns(campRes.campaigns || []);
        setDevices(devRes || []);
        if (subRes?.currentPlan?.planName) setPlanName(subRes.currentPlan.planName);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalSent = campaigns.reduce((s, c) => s + c.successCount, 0);
  const activeDevice = devices.find((d) => d.status === "active");
  const pausedDevice = devices.find((d) => (d.status as string) === "paused");
  const disabledDevice = devices.find((d) => d.status === "disabled");
  const deviceStatus = activeDevice ? "Online" : pausedDevice ? "Paused" : disabledDevice ? "Disabled" : "Offline";

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-blue-700" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Workspace Overview
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your paired Android gateway, plan limits, and outbound SMS delivery.
          </p>
        </div>
        <Link href="/dashboard/sms">
          <Button size="md" className="gap-2">
            <Send className="w-4 h-4" /> Send SMS
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up stagger-1">
        <StatCard label="Messages Sent" value={totalSent} icon={Send} />
        <div>
          <StatCard
            label="Device Status"
            value={deviceStatus}
            icon={Smartphone}
            iconBg={activeDevice ? "bg-emerald-50 border-emerald-200/80" : "bg-slate-50"}
            iconColor={activeDevice ? "text-emerald-700" : "text-slate-500"}
          />
          {pausedDevice && (
            <p className="mt-2 flex items-start gap-1.5 px-1 text-xs leading-relaxed text-amber-800">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Gateway is off — turn on &apos;Gateway Active&apos; in the Android app to resume.
            </p>
          )}
        </div>
        <StatCard label="Current Plan" value={planName} icon={CreditCard} iconBg="bg-slate-50" iconColor="text-slate-700" />
        <StatCard label="Campaigns" value={campaigns.length} icon={MessageSquare} iconBg="bg-amber-50 border-amber-200/80" iconColor="text-amber-700" />
      </div>

      {/* Device banner if none */}
      {!activeDevice && (
        <div className="rounded-xl border border-slate-900 bg-slate-950 text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 reveal-up stagger-2">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-blue-700 text-white flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Pair your Android gateway</h3>
              <p className="text-sm text-slate-300 mt-1">
                Connect your Android phone to start sending SMS and OTPs directly through your SIM.
              </p>
            </div>
          </div>
          <Link href="/dashboard/devices" className="shrink-0">
            <Button
              size="md"
              className="gap-2 bg-white text-slate-950 hover:bg-slate-100 border-white font-bold"
            >
              <Plus className="w-4 h-4" /> Connect Device
            </Button>
          </Link>
        </div>
      )}

      {/* Recent campaigns */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden reveal-up stagger-3">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h2 className="text-base font-bold text-slate-900">Recent Campaigns</h2>
          <Link href="/dashboard/sms" className="text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {campaigns.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <MessageSquare className="w-9 h-9 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700">No campaigns yet</p>
            <p className="text-sm text-slate-500 mt-1">Create your first SMS campaign to get started.</p>
            <Link href="/dashboard/sms" className="inline-block mt-4">
              <Button size="md">Send Your First SMS</Button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {campaigns.map((c) => (
              <Link
                key={c._id}
                href={`/dashboard/sms/${c._id}`}
                className="flex items-center justify-between gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {c.campaignName || "Untitled Campaign"}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {c.totalRecipients} recipients · {timeAgo(c.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs font-mono text-slate-500 hidden sm:block tabular-nums">
                    {c.successCount}/{c.totalRecipients} sent
                  </span>
                  <StatusBadge status={c.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}