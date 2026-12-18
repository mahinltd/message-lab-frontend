"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users, UserCheck, UserX, CreditCard, Smartphone, Wallet, Loader2, ArrowRight,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { AdminService } from "@/lib/admin";
import { timeAgo } from "@/lib/utils";
import { AdminUser } from "@/types";

interface Stats {
  totalUsers: number;
  verifiedUsers: number;
  unverifiedUsers: number;
  disabledUsers: number;
  activeSubscriptions: number;
  connectedDevices: number;
  registrationTrend: { last24h: number; last7d: number; last30d: number };
}

interface PaymentStats {
  pending: number;
  underReview: number;
  approved: number;
  rejected: number;
  totalRevenue: number;
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [payStats, setPayStats] = useState<PaymentStats | null>(null);
  const [recentUsers, setRecentUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [s, p, r] = await Promise.all([
          AdminService.getUserStats(),
          AdminService.getPaymentStats(),
          AdminService.getRecentUsers(),
        ]);
        setStats(s);
        setPayStats(p);
        setRecentUsers(r.users || []);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-blue-700" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Platform Operations
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Live account health, connected gateways, and payment verification queue.
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up stagger-1">
        <StatCard label="Total Users" value={stats?.totalUsers ?? 0} icon={Users} />
        <StatCard
          label="Verified Users"
          value={stats?.verifiedUsers ?? 0}
          icon={UserCheck}
          iconBg="bg-emerald-50 border-emerald-200/80"
          iconColor="text-emerald-700"
        />
        <StatCard
          label="Unverified"
          value={stats?.unverifiedUsers ?? 0}
          icon={UserX}
          iconBg="bg-amber-50 border-amber-200/80"
          iconColor="text-amber-700"
        />
        <StatCard
          label="Active Subs"
          value={stats?.activeSubscriptions ?? 0}
          icon={CreditCard}
          iconBg="bg-slate-50"
          iconColor="text-slate-700"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-up stagger-2">
        <StatCard
          label="Connected Devices"
          value={stats?.connectedDevices ?? 0}
          icon={Smartphone}
          iconBg="bg-blue-50 border-blue-200/80"
          iconColor="text-blue-700"
        />
        <StatCard
          label="Pending Payments"
          value={(payStats?.pending ?? 0) + (payStats?.underReview ?? 0)}
          icon={Wallet}
          iconBg="bg-amber-50 border-amber-200/80"
          iconColor="text-amber-700"
        />
        <StatCard
          label="Total Revenue"
          value={`৳${payStats?.totalRevenue ?? 0}`}
          icon={CreditCard}
          iconBg="bg-emerald-50 border-emerald-200/80"
          iconColor="text-emerald-700"
        />
        <StatCard
          label="New (7 days)"
          value={stats?.registrationTrend?.last7d ?? 0}
          icon={Users}
          iconBg="bg-blue-50 border-blue-200/80"
          iconColor="text-blue-700"
        />
      </div>

      {/* Two panels */}
      <div className="grid lg:grid-cols-2 gap-6 reveal-up stagger-3">
        {/* Recent registrations */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
            <h3 className="text-base font-bold text-slate-900">Recent Registrations</h3>
            <Link href="/admin/users" className="text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentUsers.slice(0, 6).map((u) => (
              <Link
                key={u._id}
                href={`/admin/users/${u._id}`}
                className="flex items-center justify-between gap-4 px-6 py-3 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{u.name}</p>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                </div>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <StatusBadge status={u.isEmailVerified ? "active" : "pending"} />
                  <span className="text-xs text-slate-400 hidden sm:block tabular-nums">{timeAgo(u.createdAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Pending payments */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
            <h3 className="text-base font-bold text-slate-900">Payment Summary</h3>
            <Link href="/admin/payments" className="text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
              Review <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-200">
            {[
              { label: "Pending", value: payStats?.pending ?? 0, tone: "text-amber-800" },
              { label: "Under Review", value: payStats?.underReview ?? 0, tone: "text-blue-800" },
              { label: "Approved", value: payStats?.approved ?? 0, tone: "text-emerald-800" },
              { label: "Rejected", value: payStats?.rejected ?? 0, tone: "text-red-800" },
            ].map((item) => (
              <div key={item.label} className="p-6 bg-white">
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className={`font-display text-3xl font-extrabold tabular-nums mt-1 ${item.tone}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}