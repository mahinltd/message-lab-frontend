"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowLeft, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { SmsService } from "@/lib/sms";
import { SmsCampaign, SmsJob } from "@/types";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/utils";

const ACTIVE_STATUSES = ["queued", "processing", "paused"];

export default function CampaignDetailsPage() {
  const params = useParams();
  const campaignId = params.campaignId as string;

  const [campaign, setCampaign] = useState<SmsCampaign | null>(null);
  const [jobs, setJobs] = useState<SmsJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const load = useCallback(async () => {
    try {
      const [camp, jobsRes] = await Promise.all([
        SmsService.getCampaign(campaignId),
        SmsService.getCampaignJobs(campaignId, 1, 100),
      ]);
      setCampaign(camp);
      setJobs(jobsRes.jobs || []);
      return camp;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, [campaignId]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      SmsService.getCampaign(campaignId),
      SmsService.getCampaignJobs(campaignId, 1, 100),
    ])
      .then(([campaignData, jobsRes]) => {
        if (cancelled) return;
        setCampaign(campaignData);
        setJobs(jobsRes.jobs || []);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [campaignId]);

  // Auto-refresh while campaign is active
  useEffect(() => {
    if (campaign && ACTIVE_STATUSES.includes(campaign.status)) {
      intervalRef.current = setInterval(() => {
        load();
      }, 4000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campaign?.status]);

  const handleCancel = async () => {
    if (!confirm("Cancel this campaign? Unsent messages will be stopped.")) return;
    setCancelling(true);
    try {
      await SmsService.cancelCampaign(campaignId);
      toast.success("Campaign cancelled");
      load();
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Failed to cancel"));
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-blue-700" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-600">Campaign not found.</p>
        <Link href="/dashboard/sms" className="inline-block mt-4">
          <Button variant="outline">Back to Messages</Button>
        </Link>
      </div>
    );
  }

  const progress =
    campaign.totalRecipients > 0
      ? Math.round((campaign.processedCount / campaign.totalRecipients) * 100)
      : 0;

  const isActive = ACTIVE_STATUSES.includes(campaign.status);

  return (
    <div className="space-y-6">
      {/* Back + header */}
      <div>
        <Link
          href="/dashboard/sms"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-3 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Messages
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              {campaign.campaignName || "Untitled Campaign"}
            </h2>
            <p className="text-sm text-slate-500 mt-1 tabular-nums">
              Created {timeAgo(campaign.createdAt)} · {campaign.encoding.toUpperCase()} ·{" "}
              {campaign.smsPartsPerMessage} part(s)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={campaign.status} />
            {isActive && (
              <Button
                variant="danger"
                size="md"
                onClick={handleCancel}
                isLoading={cancelling}
                className="gap-1.5"
              >
                <XCircle className="w-4 h-4" /> Cancel
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-slate-600">Progress</span>
          <span className="text-sm font-bold text-slate-900 tabular-nums">
            {campaign.processedCount}/{campaign.totalRecipients} ({progress}%)
          </span>
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-4 text-center pt-4 border-t border-slate-100">
          <div>
            <p className="text-2xl font-extrabold text-emerald-700 tabular-nums">{campaign.successCount}</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Sent</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-red-600 tabular-nums">{campaign.failedCount}</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Failed</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-800 tabular-nums">
              {campaign.totalRecipients - campaign.processedCount}
            </p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Remaining</p>
          </div>
        </div>
      </div>

      {/* Message preview */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Message</h3>
        <p className="text-sm text-slate-700 whitespace-pre-wrap bg-slate-50 rounded-lg p-4 border border-slate-200/80 leading-relaxed">
          {campaign.messageBody}
        </p>
      </div>

      {/* Jobs table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Recipients</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold">Recipient</th>
                <th className="text-left px-6 py-3 text-xs font-semibold">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold hidden sm:table-cell">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-3 font-mono text-xs sm:text-sm font-medium text-slate-900 tabular-nums">{job.recipient}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={job.status} />
                    {job.status === "failed" && job.failureReason && (
                      <p className="text-xs text-red-600 mt-1">{job.failureReason}</p>
                    )}
                  </td>
                  <td className="px-6 py-3 text-slate-500 hidden sm:table-cell tabular-nums">
                    {job.sentAt ? timeAgo(job.sentAt) : job.failedAt ? timeAgo(job.failedAt) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}