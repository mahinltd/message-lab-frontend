"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageContent, PlanConfig } from "@/types";
import { trackMetaEvent, trackMetaCustomEvent } from "@/lib/analytics/meta";

export function PricingSection({ content, plans }: { content: PageContent; plans: PlanConfig[] }) {
  const note = content?.pricing?.sectionContent?.pricing_section_note?.body || "";
  const pricingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = pricingRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        trackMetaEvent("ViewContent", { content_name: "pricing" });
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={pricingRef} id="pricing" className="section-padding bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <p className="text-sm font-semibold text-blue-700 mb-2 tabular-nums">
            03. Transparent Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Predictable plans that scale with your SIMs
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Start free and upgrade only when your team needs higher throughput or multi-device routing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
          {plans.map((plan, i) => {
            const isPro = plan.planId === "pro";
            return (
              <motion.div
                key={plan.planId}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className={`relative flex flex-col rounded-2xl p-7 sm:p-8 transition-[border-color,box-shadow] duration-150 ${
                  isPro
                    ? "bg-slate-950 text-white border border-slate-900 shadow-[0_24px_56px_-18px_rgba(8,12,21,0.35)]"
                    : "bg-white text-slate-900 border border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className={`pb-6 border-b ${isPro ? "border-slate-800" : "border-slate-200"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-lg font-bold ${isPro ? "text-white" : "text-slate-900"}`}>
                      {plan.displayName}
                    </h3>
                    {isPro && (
                      <span className="text-xs font-semibold text-blue-400">
                        Recommended
                      </span>
                    )}
                  </div>
                  {plan.description && (
                    <p className={`mt-1.5 text-sm ${isPro ? "text-slate-300" : "text-slate-600"}`}>
                      {plan.description}
                    </p>
                  )}

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className={`text-sm font-medium ${isPro ? "text-slate-400" : "text-slate-500"}`}>
                      ৳
                    </span>
                    <span
                      className={`text-4xl font-extrabold tabular-nums tracking-tight ${
                        isPro ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {plan.priceMonthly}
                    </span>
                    <span className={`text-sm ${isPro ? "text-slate-400" : "text-slate-500"}`}>
                      /month
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isPro ? "text-blue-400" : "text-blue-700"
                        }`}
                      />
                      <span
                        className={`text-sm leading-snug ${
                          isPro ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/register"
                    className="block"
                    onClick={() =>
                      trackMetaCustomEvent("cta_click", {
                        cta_name: "pricing_plan",
                        cta_location: "pricing",
                      })
                    }
                  >
                    <Button
                      variant={isPro ? "primary" : "outline"}
                      size="lg"
                      className={
                        isPro
                          ? "w-full bg-blue-600 hover:bg-blue-500 border-blue-600 hover:border-blue-500 text-white"
                          : "w-full"
                      }
                    >
                      {plan.priceMonthly === 0 ? "Get Started Free" : `Get ${plan.displayName}`}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {note && <p className="text-center text-sm text-slate-500 mt-10">{note}</p>}
      </div>
    </section>
  );
}