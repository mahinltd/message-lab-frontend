"use client";

import React from "react";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-slate-50">
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(146 156 173 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(146 156 173 / 0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[360px]"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgb(217 230 250 / 0.42), rgb(246 247 249 / 0.9) 65%, transparent 100%)",
        }}
      />
    </div>
  );
}