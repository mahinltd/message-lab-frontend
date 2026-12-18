import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center">
      <div className="reveal-up max-w-md">
        <p className="font-mono text-sm font-semibold text-blue-700">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">That page does not exist</h1>
        <p className="mt-3 text-slate-600">Return home or visit the Help Center to find your way around MessageLab.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="rounded-lg bg-blue-700 hover:bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors">Home</Link>
          <Link href="/help" className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors">Help Center</Link>
        </div>
      </div>
    </main>
  );
}