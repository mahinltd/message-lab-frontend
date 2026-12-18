"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Globe, LayoutDashboard, Users, Shield, Eye, ArrowRight } from "lucide-react";
import type { PageContent } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  smartphone: Smartphone,
  "sim-card": Globe,
  dashboard: LayoutDashboard,
  bulk: Users,
  shield: Shield,
  eye: Eye,
};

export function FeaturesSection({ content }: { content: PageContent }) {
  const features = [...(content?.features || [])].sort(
    (a, b) =>
      (typeof a.metadata?.order === "number" ? a.metadata.order : 0) -
      (typeof b.metadata?.order === "number" ? b.metadata.order : 0)
  );

  return (
    <section id="features" className="section-padding bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2 tabular-nums">
              01. Platform Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Infrastructure built around your own hardware
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md leading-relaxed">
            Every layer—from device pairing to delivery tracking—is designed to run reliably on standard Android phones and local SIM cards.
          </p>
        </motion.div>

        {/* Asymmetric Enterprise Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {features.map((feature, i) => {
            const icon = typeof feature.metadata?.icon === "string" ? feature.metadata.icon : "";
            const Icon = iconMap[icon] || Smartphone;
            const isHeroFeature = i === 0;
            const isWideSecondary = i === 3 && features.length >= 4;
            const colSpan = isHeroFeature
              ? "lg:col-span-7 bg-slate-950 text-white border-slate-900"
              : i === 1 || i === 2
              ? "lg:col-span-5 bg-white text-slate-900 border-slate-200"
              : isWideSecondary
              ? "lg:col-span-7 bg-white text-slate-900 border-slate-200"
              : "lg:col-span-4 bg-white text-slate-900 border-slate-200";

            // Balance grid rows cleanly when 6 items exist: row 1 (7+5), row 2 (5+7), row 3 (6+6)
            const balancedColSpan =
              features.length === 6
                ? i === 0
                  ? "lg:col-span-7 bg-slate-950 text-white border-slate-900"
                  : i === 1
                  ? "lg:col-span-5 bg-white text-slate-900 border-slate-200"
                  : i === 2
                  ? "lg:col-span-5 bg-white text-slate-900 border-slate-200"
                  : i === 3
                  ? "lg:col-span-7 bg-white text-slate-900 border-slate-200"
                  : "lg:col-span-6 bg-white text-slate-900 border-slate-200"
                : colSpan;

            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-[border-color,box-shadow] duration-150 ${
                  isHeroFeature ? "hover:border-slate-700" : "hover:border-slate-300"
                } ${balancedColSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                        isHeroFeature
                          ? "bg-slate-900 border-slate-800 text-blue-400"
                          : "bg-slate-50 border-slate-200 text-blue-700"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isHeroFeature ? "text-slate-400" : "text-slate-400"
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-bold tracking-tight ${
                      isHeroFeature ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                      isHeroFeature ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {feature.body}
                  </p>
                </div>

                {isHeroFeature && (
                  <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
                    <span>Web / API</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                    <span>Encrypted Relay</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                    <span>Your Android SIM</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Delivered</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}