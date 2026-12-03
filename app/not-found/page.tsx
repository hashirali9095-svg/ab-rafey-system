import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  description: "The requested page could not be found.",
};

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function NotFoundPage() {
  return (
    <section className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-2xl py-16 text-center">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">404</h1>
        <p className="text-slate-600 mb-6">Page not found</p>
        <p className="text-slate-500 mb-12">The page you are looking for does not exist.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="rounded-md bg-cobalt px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-steel transition-colors"
            aria-label="Go to Home"
          >
            Go Home
          </Link>
          <Link
            href="/about"
            className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Go to About"
          >
            About
          </Link>
        </div>
      </div>
    </section>
  );
}
