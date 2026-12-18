"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, MessageSquare, Smartphone, CreditCard, Settings, Inbox, Download, KeyRound, X, ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SmsService } from "@/lib/sms";
import { BrandLogo } from "@/components/layout/BrandLogo";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/sms", label: "Messages", icon: MessageSquare },
  { href: "/dashboard/inbox", label: "Inbox", icon: Inbox, badge: true },
  { href: "/dashboard/devices", label: "Devices", icon: Smartphone },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
  { href: "/dashboard/developer", label: "Developer API", icon: KeyRound },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/download-apk", label: "Download Android App", icon: Download },
];

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function DashboardSidebar({ open, onClose }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchUnread = async () => {
      try {
        const count = await SmsService.getInboxUnread();
        if (active) setUnread(count);
      } catch {
        // Inbox may be unavailable while the session is being restored.
      }
    };

    void fetchUnread();
    return () => { active = false; };
  }, []);

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col",
          "transform transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-200">
          <Link href="/dashboard" className="flex items-center gap-2.5 whitespace-nowrap">
            <BrandLogo className="h-8 w-8 rounded-lg border border-slate-200" />
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900">
              MessageLab
            </span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 pb-2 text-xs font-semibold text-slate-400">
            Workspace
          </p>
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap",
                  active
                    ? "bg-slate-900 text-white font-semibold"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("w-4 h-4 shrink-0", active ? "text-blue-400" : "text-slate-400")} />
                <span className="truncate">{item.label}</span>
                {item.badge && unread > 0 && (
                  <span className={cn(
                    "ml-auto px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums",
                    active ? "bg-blue-600 text-white" : "bg-blue-700 text-white"
                  )}>
                    {unread}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-3.5 border-t border-slate-200">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
            Back to Website
          </Link>
        </div>
      </aside>
    </>
  );
}