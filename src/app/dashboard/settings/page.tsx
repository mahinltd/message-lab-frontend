"use client";

import React from "react";
import { User, Lock } from "lucide-react";
import { ProfileForm } from "@/components/settings/ProfileForm";
import { ChangePasswordForm } from "@/components/settings/ChangePasswordForm";
import { useAuthStore } from "@/stores/authStore";

export default function SettingsPage() {
  const { user } = useAuthStore();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Settings</h2>
        <p className="text-sm text-slate-500 mt-1">
          Manage your account preferences and security.
        </p>
      </div>

      {/* Profile */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
          <div className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center">
            <User className="w-4 h-4 text-blue-700" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Profile Information</h3>
            <p className="text-xs text-slate-500">Update your personal details</p>
          </div>
        </div>
        <ProfileForm />
      </div>

      {/* Password */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
          <div className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center">
            <Lock className="w-4 h-4 text-amber-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Change Password</h3>
            <p className="text-xs text-slate-500">
              Keep your account secure with a strong password
            </p>
          </div>
        </div>

        {user?.authProviders?.google && !user?.authProviders?.local ? (
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-900">
            This account uses Google sign-in and does not currently have a local password.
            Password changes are unavailable for this account.
          </div>
        ) : (
          <ChangePasswordForm />
        )}
      </div>
    </div>
  );
}