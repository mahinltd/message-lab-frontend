import React from "react";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { PlanConfig } from "@/types";
import { cn } from "@/lib/utils";

interface PlanCardProps {
  plan: PlanConfig;
  isCurrentPlan: boolean;
  onSelect: (plan: PlanConfig) => void;
}

export function PlanCard({ plan, isCurrentPlan, onSelect }: PlanCardProps) {
  const isPro = plan.planId === "pro";
  const isFree = plan.priceMonthly === 0;

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl bg-white p-6 border transition-colors",
        isPro && !isCurrentPlan
          ? "border-2 border-blue-700 shadow-sm"
          : isCurrentPlan
          ? "border-emerald-600"
          : "border-slate-200 hover:border-slate-300"
      )}
    >
      {isPro && !isCurrentPlan && (
        <span className="absolute -top-2.5 left-5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-blue-700 text-white text-xs font-semibold">
          <Star className="w-3 h-3 fill-current" /> Most Popular
        </span>
      )}

      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">{plan.displayName}</h3>
        {isCurrentPlan && <StatusBadge status="active" />}
      </div>

      {plan.description && (
        <p className="mt-1.5 text-sm text-slate-600">{plan.description}</p>
      )}

      <div className="mt-4 pb-4 border-b border-slate-200 flex items-baseline gap-1">
        <span className="text-sm font-medium text-slate-500">৳</span>
        <span className="text-3xl font-extrabold text-slate-900 tabular-nums">{plan.priceMonthly}</span>
        <span className="text-sm text-slate-500">/month</span>
      </div>

      <ul className="mt-5 space-y-2.5 flex-1">
        {plan.features.map((f: string) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <span className="text-sm text-slate-700">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {isCurrentPlan ? (
          <Button variant="secondary" size="md" className="w-full" disabled>
            Current Plan
          </Button>
        ) : isFree ? (
          <Button variant="outline" size="md" className="w-full" disabled>
            Already Free
          </Button>
        ) : (
          <Button variant="primary" size="md" className="w-full" onClick={() => onSelect(plan)}>
            {isCurrentPlan ? "Current" : "Upgrade"}
          </Button>
        )}
      </div>
    </div>
  );
}