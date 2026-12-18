"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, LogOut, ChevronDown, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { AuthService } from "@/lib/auth";
import { getInitials } from "@/lib/utils";
import { toast } from "sonner";

const titles: Record<string, string> = {
  "/admin": "Overview",
  "/admin/users": "User Management",
  "/admin/payments": "Payment Review",
  "/admin/content": "Content Manager",
  "/admin/plans": "Plan Manager",
  "/admin/settings": "Platform Settings",
  "/admin/security": "Security Logs",
  "/admin/jobs": "Scheduled Jobs",
};

interface AdminTopbarProps {
  onMenuClick: () => void;
}

export function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const title =
    titles[pathname] ||
    (pathname.startsWith("/admin/users/") ? "User Details" : "Admin");

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await AuthService.logout();
    } catch {}
    logout();
    toast.success("Logged out");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          aria-label="Open admin navigation"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 font-medium">Admin Console</span>
          <span className="hidden sm:inline text-slate-300">/</span>
          <h1 className="font-display text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate">
            {title}
          </h1>
          <span className="hidden md:inline-flex items-center gap-1 ml-1 text-xs font-semibold text-blue-700 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" /> Administrator
          </span>
        </div>
      </div>

      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white text-xs font-bold">
            {user ? getInitials(user.name) : "?"}
          </div>
          <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[160px] truncate">
            {user?.name}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100">
              <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}