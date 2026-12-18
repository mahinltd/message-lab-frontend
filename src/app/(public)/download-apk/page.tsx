import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, ShieldCheck, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MetaDownloadLink } from "@/components/analytics/MetaDownloadLink";

export const metadata: Metadata = {
  title: "Download Android App",
  description: "Download the official MessageLab Android app and connect your phone to your personal SMS gateway.",
  alternates: { canonical: `${siteConfig.url}/download-apk` },
  robots: { index: true, follow: true },
};

export default function DownloadApkPage() {
  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl reveal-up">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold text-blue-700">
                Official Android Application
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Download MessageLab
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Install MessageLab on the Android phone you want to pair with your dashboard and use its own SIM to send and receive SMS.
              </p>

              <div className="mt-6">
                <MetaDownloadLink />
              </div>

              <p className="mt-6 text-xs leading-relaxed text-slate-500">
                After downloading, allow installation on your Android device if prompted, then open the app to scan your dashboard QR code.
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-50/80 border-t lg:border-t-0 lg:border-l border-slate-200 p-8 sm:p-10 flex flex-col justify-center space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Pair securely</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Open the app and scan the QR code or enter the pairing code shown in your dashboard.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Use your own phone</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Keep the app installed and online on the Android phone serving as your SMS gateway.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}