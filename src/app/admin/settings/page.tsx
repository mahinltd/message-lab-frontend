"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Pencil } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { AdminService } from "@/lib/admin";
import { toast } from "sonner";
import { AdminSetting } from "@/types";
import { getApiErrorMessage } from "@/lib/utils";

type SettingItem = AdminSetting;

export default function AdminSettingsPage() {
  const [grouped, setGrouped] = useState<Record<string, SettingItem[]>>({});
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<SettingItem | null>(null);
  const [valueText, setValueText] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      const data = await AdminService.getSettings();
      const groupedMap: Record<string, SettingItem[]> = {};
      for (const s of data.settings || []) {
        if (!groupedMap[s.category]) groupedMap[s.category] = [];
        groupedMap[s.category].push(s);
      }
      setGrouped(groupedMap);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    AdminService.getSettings()
      .then((data) => {
        if (cancelled) return;
        const groupedMap: Record<string, SettingItem[]> = {};
        for (const setting of data.settings || []) {
          if (!groupedMap[setting.category]) groupedMap[setting.category] = [];
          groupedMap[setting.category].push(setting);
        }
        setGrouped(groupedMap);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const openEdit = (s: SettingItem) => {
    setEditing(s);
    setValueText(typeof s.value === "string" ? s.value : JSON.stringify(s.value, null, 2));
  };

  const save = async () => {
    if (!editing) return;
    setBusy(true);

    let parsed: unknown = valueText;
    let valueType = "string";
    try {
      parsed = JSON.parse(valueText);
      valueType = typeof parsed === "boolean" ? "boolean" : typeof parsed === "number" ? "number" : "json";
    } catch {
      valueType = "string";
      parsed = valueText;
    }

    try {
      await AdminService.upsertSetting({
        key: editing.key,
        value: parsed,
        valueType,
        description: editing.description || null,
        category: editing.category,
      });
      toast.success("Setting saved");
      void AdminService.revalidatePublicContent().catch(() => undefined);
      setEditing(null);
      load();
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Save failed"));
    } finally {
      setBusy(false);
    }
  };

  const preview = (v: unknown) => {
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "number") return String(v);
    if (typeof v === "string") return v.length > 40 ? v.slice(0, 40) + "..." : v;
    return JSON.stringify(v);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Platform Settings</h2>
        <p className="text-sm text-slate-600 mt-1">Global configuration for the entire platform.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="w-7 h-7 animate-spin text-blue-700" /></div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="px-6 py-3.5 border-b border-slate-200 bg-slate-50/80">
                <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wider">{category}</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {items.map((s) => (
                  <div key={s.key} className="flex items-center justify-between gap-4 px-6 py-3.5 hover:bg-slate-50/80 transition-colors">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 font-mono">{s.key}</p>
                      {s.description && <p className="text-xs text-slate-500 mt-1">{s.description}</p>}
                    </div>
                    <div className="flex items-center gap-2.5 flex-shrink-0">
                      <span className="text-xs font-mono font-medium text-blue-800 bg-blue-50 border border-blue-200/70 px-2.5 py-1 rounded-md tabular-nums">
                        {preview(s.value)}
                      </span>
                      <button
                        onClick={() => openEdit(s)}
                        aria-label={`Edit ${s.key}`}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-700 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={`Edit: ${editing?.key || ""}`}>
        {editing && (
          <div className="space-y-4">
            {editing.description && (
              <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">{editing.description}</p>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Value <span className="text-slate-400">({editing.valueType})</span>
              </label>
              <textarea
                value={valueText}
                onChange={(e) => setValueText(e.target.value)}
                rows={4}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 resize-y transition-colors"
              />
              <p className="text-xs text-slate-500 mt-1.5">
                Booleans: true/false · Numbers: 3000 · Strings: plain text · Objects: JSON
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" size="md" className="flex-1" onClick={() => setEditing(null)}>Cancel</Button>
              <Button variant="primary" size="md" className="flex-1" onClick={save} isLoading={busy}>Save</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}