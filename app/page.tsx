import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  description: "Custom software development, IT consultancy, system analysis, QA, outsourcing, and computer sciences R&D. Registered with SECP CUIN 0359741 and FBR NTN K337955-5.",
  alternates: { canonical: "/" },
};

import Link from "next/link";
import { ArrowRight, Code, ShieldCheck, Users } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/constants";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="px-4 py-12 md:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            Custom Software and IT Services
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            {COMPANY.name} delivers custom software development, IT consultancy,
            system analysis, quality assurance, outsourcing, and computer sciences
            R&amp;D to businesses across Pakistan. Registered with SECP (CUIN {COMPANY.sepuCuin}) and FBR (NTN {COMPANY.fbrNtn}).
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/contact"
              className="rounded-md bg-cobalt px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-steel transition-colors"
              aria-label="Send an inquiry"
            >
              Start an inquiry <ArrowRight size={16} className="ml-2" />
            </a>
            <a
              href={`tel:${COMPANY.phone}`}
              className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Call +92 323 5946366"
            >
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-gray-50 py-16 border-y border-slate-200">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Core Services</h2>
            <p className="text-slate-600">Registered services per the SECP Memorandum of Association.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-8 rounded-md bg-cobalt flex items-center justify-center mb-4">
                  <Code size={18} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{service.summary}</p>
                <ul className="text-xs text-slate-500 space-y-1 mb-5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 pl-2">
                      <span className="text-steel">-</span> {d}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Details <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / verification */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-8 md:p-12 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Verified Corporate Details</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 rounded border border-slate-100 bg-gray-50">
                <ShieldCheck size={20} className="text-steel mb-2" />
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  SECP CUIN
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {COMPANY.sepuCuin}
                </p>
              </div>
              <div className="p-4 rounded border border-slate-100 bg-gray-50">
                <Users size={20} className="text-steel mb-2" />
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  FBR NTN
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {COMPANY.fbrNtn}
                </p>
              </div>
              <div className="p-4 rounded border border-slate-100 bg-gray-50">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Incorporated
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {COMPANY.incorporated}
                </p>
              </div>
              <div className="p-4 rounded border border-slate-100 bg-gray-50">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Headquarters
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {COMPANY.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            How We Work
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className="p-6 rounded-lg border border-slate-200 bg-white shadow-sm"
              >
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-cobalt text-white text-xs font-bold mb-4">
                  {step}
                </div>
                <h3 className="text-lg font-bold mb-2">
                  {step === 1 ? "Discovery" : step === 2 ? "Build" : "Launch"}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step === 1
                    ? "We analyze requirements and define scope."
                    : step === 2
                    ? "We design, develop, and test the solution."
                    : "We deploy and support delivery."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion />

      {/* CTA */}
      <section className="py-16 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 md:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to start your project?</h2>
          <p className="text-slate-600 mb-8">Contact us for a direct inquiry.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/contact"
              className="rounded-md bg-cobalt px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-steel transition-colors"
              aria-label="Open contact page"
            >
              Get in touch <ArrowRight size={16} className="ml-2" />
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label={`Email ${COMPANY.email}`}
            >
              {COMPANY.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
