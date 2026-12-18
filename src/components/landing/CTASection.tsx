"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageContent } from "@/types";

export function CTASection({ content }: { content: PageContent }) {
  const title = content.pages.cta_title?.title || "Ready to take control of your SMS delivery?";
  const description =
    content.pages.cta_description?.body ||
    "Connect your Android phone in minutes and send OTPs, alerts, and campaigns directly through your own SIM.";

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-2xl bg-slate-950 border border-slate-900 px-6 sm:px-12 py-12 lg:py-16 shadow-[0_24px_60px_-20px_rgba(8,12,21,0.42)]"
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgb(146 156 173 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(146 156 173 / 0.14) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {title}
              </h2>
              <p className="mt-3.5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {description}
              </p>
              <p className="mt-5 text-xs font-medium text-slate-400">
                2-minute device pairing · No gateway setup fee · Works with local Android SIMs
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
              <Link href="/register" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-slate-950 hover:bg-slate-100 border-white font-bold gap-2 group"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link href="#pricing" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-slate-700 bg-transparent text-white hover:bg-slate-900 hover:border-slate-500 hover:text-white"
                >
                  Compare Plans
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}