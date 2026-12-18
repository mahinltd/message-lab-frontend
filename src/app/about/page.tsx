import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { FounderAvatar } from "@/components/about/FounderAvatar";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  MessageCircle,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About MessageLab",
  description:
    "Learn about MessageLab, founded by Md. Tanvir Rahman to help training centers, coaching centers, and growing small businesses send SMS and OTPs using their own Android device.",
  alternates: { canonical: `${siteConfig.url}/about` },
  robots: { index: true, follow: true },
};

const officialLinks = [
  {
    label: "WhatsApp",
    value: "01836171236",
    href: "https://wa.me/8801836171236",
    external: true,
    icon: MessageCircle,
    iconBg: "bg-emerald-50 border-emerald-200/80 text-emerald-700",
    hoverBorder: "hover:border-emerald-300",
    mono: true,
  },
  {
    label: "Support Call",
    value: "+8809658951973",
    href: "tel:+8809658951973",
    external: false,
    icon: Phone,
    iconBg: "bg-blue-50 border-blue-200/80 text-blue-700",
    hoverBorder: "hover:border-blue-300",
    mono: true,
  },
  {
    label: "Email",
    value: "info.mahin.ltd@gmail.com",
    href: "mailto:info.mahin.ltd@gmail.com",
    external: false,
    icon: Mail,
    iconBg: "bg-slate-100 border-slate-200 text-slate-700",
    hoverBorder: "hover:border-slate-300",
    mono: false,
  },
];

export default function AboutPage() {
  const founderCreditSection = (
    <section aria-labelledby="founder-ownership-heading" className="space-y-8">
      {/* Founder Header & Portrait */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <FounderAvatar />
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Founder &amp; Ownership Credit
            </p>
            <h2
              id="founder-ownership-heading"
              className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5"
            >
              Md. Tanvir Rahman
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-0.5">
              Creator &amp; Developer · Built for Training Centers &amp; Small Businesses
            </p>
          </div>
        </div>
      </div>

      {/* Founder Mission Statement */}
      <blockquote className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 text-slate-700 text-[15px] sm:text-base leading-relaxed">
        &ldquo;I am Md. Tanvir Rahman, a developer. I built MessageLab with everyday small
        businesses in mind—such as training centers, coaching centers, and growing local
        organizations that cannot afford expensive SMS gateways or high upfront platform costs in
        the beginning. This platform lets them send SMS and run OTP verification using their own
        Android device easily and affordably.&rdquo;
      </blockquote>

      {/* Official Contact & Social Links */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Official Contact &amp; Social Links
          </h3>
          <span className="text-xs font-medium text-slate-500">Direct Channels</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3.5">
          {officialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:shadow-xs ${item.hoverBorder}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">{item.label}</p>
                    <p
                      className={`text-sm font-semibold text-slate-900 truncate tabular-nums mt-0.5 ${
                        item.mono ? "font-mono text-[13px]" : ""
                      }`}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors shrink-0" />
              </a>
            );
          })}

          <a
            href="https://www.facebook.com/tanvir8268"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:shadow-xs hover:border-blue-300"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg border border-blue-200/80 bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.25h2.77l.41-3.22H13.5V8.48c0-.93.26-1.56 1.6-1.56h1.7V4.03A22.7 22.7 0 0 0 14.32 3.9c-2.45 0-4.13 1.5-4.13 4.24v2.39H7.4v3.22h2.79V22h3.31Z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Facebook</p>
                <p className="text-sm font-semibold text-slate-900 truncate font-mono text-[13px] mt-0.5">
                  facebook.com/tanvir8268
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors shrink-0" />
          </a>

          <a
            href="https://github.com/mahinltd"
            target="_blank"
            rel="noopener noreferrer"
            className="group sm:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:shadow-xs hover:border-slate-400"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg border border-slate-900 bg-slate-900 text-white flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">GitHub</p>
                <p className="text-sm font-semibold text-slate-900 truncate font-mono text-[13px] mt-0.5">
                  github.com/mahinltd
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );

  return (
    <InfoPageLayout
      title="About MessageLab"
      contentKey="about_page"
      defaultContent={`
        <h2>Our Mission</h2>
        <p>MessageLab is a practical SMS and OTP verification platform that connects your Android smartphone via the MessageLab mobile app so you can send SMS and handle OTP verification directly through the web.</p>

        <h2>Why We Built This</h2>
        <p>Traditional SMS gateways often come with heavy upfront commitments, rigid sender approvals, and complex pricing. MessageLab helps small businesses, training centers, coaching centers, and growing organizations stay in full control using their own Android phone and SIM.</p>

        <h2>Our Values</h2>
        <ul>
          <li><strong>Affordability:</strong> Built for small teams starting out without massive gateway costs</li>
          <li><strong>Transparency:</strong> No hidden fees, no black-box routing</li>
          <li><strong>Security:</strong> Encrypted device pairing and reliable OTP workflows</li>
          <li><strong>Ownership:</strong> Your phone, your SIM, your messages</li>
        </ul>
      `}
      afterContent={founderCreditSection}
    />
  );
}