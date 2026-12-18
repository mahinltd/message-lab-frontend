"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/authStore";
import type { PageContent } from "@/types";
import { BrandLogo } from "@/components/layout/BrandLogo";

const navLinks = [
  { name: "Features", href: "/#features" },
  { name: "Workflow", href: "/#how-it-works" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Download App", href: "/download-apk" },
  { name: "About", href: "/about" },
];

export function Navbar({ content }: { content: PageContent }) {
  const brandName = content.header.site_name?.title || "MessageLab";
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-150 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs"
          : "bg-slate-50/90 backdrop-blur-sm border-b border-slate-200/70"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group">
          <BrandLogo className="h-8 w-8 rounded-lg border border-slate-200 transition-transform duration-150 motion-safe:group-hover:scale-[1.03]" />
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            {brandName}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <a
                key={l.name}
                href={l.href}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  active
                    ? "text-slate-900 border-blue-700 font-semibold"
                    : "text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                {l.name}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button size="md">Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="md">Log In</Button>
              </Link>
              <Link href="/register">
                <Button size="md">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((l) => (
                <a
                  key={l.name}
                  href={l.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block px-3.5 py-3 rounded-lg text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                >
                  {l.name}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 space-y-2">
                {isAuthenticated ? (
                  <Link href="/dashboard" className="block">
                    <Button className="w-full">Dashboard</Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/login" className="block">
                      <Button variant="outline" className="w-full">Log In</Button>
                    </Link>
                    <Link href="/register" className="block">
                      <Button className="w-full">Get Started</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}