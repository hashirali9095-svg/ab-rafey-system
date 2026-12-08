import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  description: "Company overview, SECP CUIN 0359741, FBR NTN K337955-5, mission, and Islamabad headquarters.",
  alternates: { canonical: "/about" },
};

import Link from "next/link";
import { Building2, MapPin, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function AboutPage() {
  return (
    <section className="px-4 py-12 md:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">About Us</h1>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {COMPANY.name} is a registered private limited company based in Pakistan
              Islamabad, Pakistan, providing professional IT and software
              development services to public and private sector clients.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We engineer custom software, manage IT projects, design system
              architectures, deliver quality assurance, operate IT outsourcing,
              and conduct computer sciences research and development.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Company Registration</h2>
            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Building2 size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    Legal name
                  </dt>
                  <dd className="text-slate-900 font-medium">
                    {COMPANY.name}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    SECP CUIN
                  </dt>
                  <dd className="text-slate-900 font-medium">{COMPANY.sepuCuin}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    FBR NTN
                  </dt>
                  <dd className="text-slate-900 font-medium">{COMPANY.fbrNtn}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    Registered office
                  </dt>
                  <dd className="text-slate-900 font-medium leading-relaxed">
                    {COMPANY.address}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp
                  </dt>
                  <dd className="text-slate-900 font-medium">
                    <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneDisplay}</a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 text-steel flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    Email
                  </dt>
                  <dd className="text-slate-900 font-medium">
                    <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-16 mb-4">Mission</h2>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          To deliver dependable, well-engineered software and IT services that
          solve real business problems for organizations in Islamabad and across
          Pakistan.
        </p>
      </div>
    </section>
  );
}
