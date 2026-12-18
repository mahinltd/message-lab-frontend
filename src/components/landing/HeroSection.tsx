"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, ShieldCheck, Webhook, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardMockup } from "./DashboardMockup";
import type { PageContent } from "@/types";
import { trackMetaCustomEvent } from "@/lib/analytics/meta";

const engineeringSpecs = [
  {
    icon: Smartphone,
    title: "Your Own SIM & Number",
    detail: "Dispatch directly from your Android carrier plan",
  },
  {
    icon: Webhook,
    title: "REST API & Web Console",
    detail: "Automate OTPs or run bulk notices from one workspace",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted Device Relay",
    detail: "Paired hardware tokens with scoped API access",
  },
  {
    icon: Zap,
    title: "Zero Gateway Markups",
    detail: "No per-SMS aggregator middleman fees or approvals",
  },
];

export function HeroSection({ content }: { content: PageContent }) {
  const badge = content?.hero?.hero_badge?.title || "Android-Powered SMS Infrastructure";
  const title = content?.hero?.hero_title?.title || "Turn Your Android Into a Personal SMS Gateway";
  const subtitle =
    content?.hero?.hero_subtitle?.body ||
    "Send OTP codes, student alerts, and transactional messages directly through your own Android SIM with a web workspace and REST API.";
  const ctaPrimary = content?.hero?.hero_cta_primary?.title || "Get Started Free";
  const ctaPrimaryLink = content?.hero?.hero_cta_primary?.body || "/register";
  const ctaSecondary = content?.hero?.hero_cta_secondary?.title || "View Pricing";
  const configuredSecondaryLink = content?.hero?.hero_cta_secondary?.body;
  const ctaSecondaryLink =
    configuredSecondaryLink === "/pricing" ? "/#pricing" : configuredSecondaryLink || "/#pricing";

  const words = title.split(" ");
  const head = words.slice(0, -3).join(" ");
  const tail = words.slice(-3).join(" ");

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Primary Conversion */}
          <div className="lg:col-span-5 text-left">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-sm font-semibold text-blue-700 mb-4"
            >
              {badge}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04 }}
              className="text-[clamp(2.25rem,3.9vw,3.45rem)] font-extrabold text-slate-900 leading-[1.06] tracking-tight"
            >
              {head} <span className="text-blue-700">{tail}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="mt-5 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <Link
                href={ctaPrimaryLink}
                onClick={() => trackMetaCustomEvent("cta_click", { cta_name: "primary", cta_location: "hero" })}
              >
                <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2 group shadow-sm">
                  {ctaPrimary}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link
                href={ctaSecondaryLink}
                onClick={() => trackMetaCustomEvent("cta_click", { cta_name: "pricing", cta_location: "hero" })}
              >
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {ctaSecondary}
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="mt-7 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500"
            >
              <span>Android 8.0+ compatible</span>
              <span aria-hidden="true">·</span>
              <span>2-minute QR pairing</span>
              <span aria-hidden="true">·</span>
              <span>Free tier included</span>
            </motion.div>
          </div>

          {/* Right Column: Live Interactive Console & API Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-7 min-w-0"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>

      {/* Full-Width Engineering Specification Strip */}
      <div className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {engineeringSpecs.map((spec) => (
              <div key={spec.title} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3">
                <spec.icon className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900">{spec.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{spec.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}