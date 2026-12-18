"use client";

import React from "react";
import Link from "next/link";
import { Mail, Home, Phone, MessageCircle } from "lucide-react";
import type { PageContent } from "@/types";
import { BrandLogo } from "@/components/layout/BrandLogo";

interface FooterLink {
  name: string;
  href: string;
  external?: boolean;
  anchor?: boolean;
}

const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/#features", anchor: true },
      { name: "Pricing", href: "/#pricing", anchor: true },
      { name: "Workflow", href: "/#how-it-works", anchor: true },
      { name: "Download Android App", href: "/download-apk" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Anti-Spam Policy", href: "/anti-spam" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Documentation", href: "/docs" },
      { name: "Status", href: "/status" },
      { name: "Contact Support", href: "/support" },
    ],
  },
];

export function Footer({ content }: { content: PageContent }) {
  const description =
    content?.footer?.footer_description?.body ||
    content?.footer?.footer_description_text?.body ||
    "Turn your Android smartphone into a dependable SMS & OTP gateway controlled from the web and REST API.";

  const copyright =
    content?.footer?.footer_copyright?.body ||
    `© ${new Date().getFullYear()} MessageLab. All rights reserved.`;

  const tagline =
    content?.footer?.footer_tagline?.body || "Built by Md. Tanvir Rahman in Bangladesh";

  const facebookUrl =
    content?.footer?.footer_social_facebook?.body ||
    "https://www.facebook.com/tanvir8268";

  const supportEmail =
    content?.footer?.footer_support_email?.body || "info.mahin.ltd@gmail.com";

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hash = href.slice(href.indexOf("#"));
    if (window.location.pathname !== "/") return;
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-10">
            <div className="col-span-2">
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
                <BrandLogo className="h-8 w-8 rounded-lg border border-slate-200" />
                <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                  MessageLab
                </span>
              </Link>

              <p className="text-sm text-slate-600 max-w-xs leading-relaxed mb-6">
                {description}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-colors"
                  aria-label="Home"
                  title="Go to Homepage"
                >
                  <Home className="w-4 h-4" />
                </Link>

                <a
                  href="https://wa.me/8801836171236"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-emerald-700 hover:bg-emerald-700 hover:text-white transition-colors"
                  aria-label="WhatsApp"
                  title="WhatsApp: 01836171236"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <a
                  href="tel:+8809658951973"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-blue-700 hover:bg-blue-700 hover:text-white transition-colors"
                  aria-label="Call Support"
                  title="Support Call: +8809658951973"
                >
                  <Phone className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${supportEmail}?subject=MessageLab Support`}
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-blue-700 hover:bg-blue-700 hover:text-white transition-colors"
                  aria-label="Email Us"
                  title={`Email: ${supportEmail}`}
                >
                  <Mail className="w-4 h-4" />
                </a>

                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-blue-700 hover:bg-blue-700 hover:text-white transition-colors"
                  aria-label="Facebook"
                  title="Facebook: Md. Tanvir Rahman"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.25h2.77l.41-3.22H13.5V8.48c0-.93.26-1.56 1.6-1.56h1.7V4.03A22.7 22.7 0 0 0 14.32 3.9c-2.45 0-4.13 1.5-4.13 4.24v2.39H7.4v3.22h2.79V22h3.31Z" />
                  </svg>
                </a>

                <a
                  href="https://github.com/mahinltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:border-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                  aria-label="GitHub"
                  title="GitHub: mahinltd"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z" />
                  </svg>
                </a>
              </div>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold text-slate-900 mb-4 tracking-wide">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) =>
                    link.anchor ? (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          onClick={(e) => handleAnchorClick(e, link.href)}
                          className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                        >
                          {link.name}
                        </a>
                      </li>
                    ) : (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                        >
                          {link.name}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">{copyright}</p>
          <p className="text-xs text-slate-500">{tagline}</p>
        </div>
      </div>
    </footer>
  );
}