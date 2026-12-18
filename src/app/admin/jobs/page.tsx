"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Play, Timer, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { AdminService, clearAdminCache } from "@/lib/admin";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";
import { AdminJob, AdminJobLog } from "@/types";
import { getApiErrorMessage } from "@/lib/utils";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<AdminJob[]>([]);
  const [logs, setLogs] = useState<AdminJobLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState<string | null>(null);

  const load = async () => {
    try {
      const [j, l] = await Promise.all([
        AdminService.getJobs(),
        AdminService.getJobLogs(15),
      ]);
      setJobs(j.jobs || []);
      setLogs(l.logs || []);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    Promise.all([AdminService.getJobs(), AdminService.getJobLogs(15)])
      .then(([jobsData, logsData]) => {
        if (cancelled) return;
        setJobs(jobsData.jobs || []);
        setLogs(logsData.logs || []);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const trigger = async (name: string) => {
    setTriggering(name);
    try {
      const res = await AdminService.triggerJob(name);
      toast.success(res?.message || `Job "${name}" triggered`);
      setTimeout(load, 1000);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Trigger failed"));
    } finally {
      setTriggering(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Scheduled Jobs</h2>
          <p className="text-sm text-slate-600 mt-1">Background tasks running on the server.</p>
        </div>
        <Button variant="outline" size="md" className="gap-2" onClick={() => { clearAdminCache(); setLoading(true); void load(); }}>
          <RefreshCw className="w-4 h-4" /> Refresh
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="w-7 h-7 animate-spin text-blue-700" /></div>
      ) : (
        <>
          {/* Jobs grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {jobs.map((job) => (
              <div key={job.name} className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center flex-shrink-0">
                        <Timer className="w-5 h-5 text-blue-700" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 font-mono truncate">{job.name}</h3>
                        <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                          {job.isRunning ? "Running now" : job.lastExecution ? `Last: ${timeAgo(job.lastExecution.startedAt)}` : "Never run"}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={job.isRunning ? "processing" : job.lastExecution?.result?.success ? "active" : "pending"} />
                  </div>
                  {job.lastExecution?.result && (
                    <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg p-3 mb-4 tabular-nums">
                      {job.lastExecution.result.message}
                      {job.lastExecution.result.affectedCount != null && (
                        <span className="font-semibold text-slate-900"> ({job.lastExecution.result.affectedCount} affected)</span>
                      )}
                    </p>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1.5"
                  onClick={() => trigger(job.name)}
                  isLoading={triggering === job.name}
                >
                  <Play className="w-3.5 h-3.5" /> Run Now
                </Button>
              </div>
            ))}
          </div>

          {/* Recent logs */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/80">
              <h3 className="text-base font-bold text-slate-900 tracking-tight">Recent Executions</h3>
            </div>
            {logs.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-slate-500">No executions yet</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {logs.map((log, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 px-6 py-3.5 hover:bg-slate-50/80 transition-colors">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 font-mono truncate">{log.jobName}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {log.result?.message || "—"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <StatusBadge status={log.result?.success ? "active" : "failed"} />
                      <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">{timeAgo(log.startedAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}