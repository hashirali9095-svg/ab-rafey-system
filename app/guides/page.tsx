"use client";

import { useState } from "react";
import { Search, ShieldCheck, MapPin } from "lucide-react";

type Guide = {
  id: string;
  title: string;
  slug: string;
  summary: string;
};

const GUIDES: Guide[] = [
  {
    id: "1",
    title: "How to Scope a Custom Software Project Before Development",
    slug: "how-to-scope-custom-software",
    summary:
      "Four concrete steps to define project scope: Core Problem and Users, Must-Have vs. Later Features, Data and Integration Needs, and Acceptance Criteria.",
  },
  {
    id: "2",
    title: "Pre-Launch QA and Security Checklist for Business Web Apps",
    slug: "pre-launch-qa-security-checklist",
    summary:
      "Five concrete checks to perform before launching: Input Validation & XSS Protection, No Exposed Secrets, Security Headers & HTTPS, Mobile & Cross-Viewport Testing, and Broken Link & Error Handling Audit.",
  },
  {
    id: "3",
    title: "What to Verify Before Hiring an IT Partner in Pakistan",
    slug: "verify-it-partner-pakistan",
    summary:
      "Four essential checks: SECP Incorporation, FBR Tax Registration, Written Statement of Work, and Verifiable Contact & Office Details.",
  },
];

export default function GuidesPage() {
  const [active, setActive] = useState(GUIDES[0].id);

  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Guides & Resources</h1>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl">
          Practical guides for software development, QA security, and IT partner verification from AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="rounded-lg border border-slate-200 bg-white p-6 hover:border-cobalt hover:transition-colors cursor-pointer"
              onClick={() => setActive(guide.id)}
            >
              <div className="w-8 h-8 rounded-md bg-cobalt flex items-center justify-center mb-4">
                {guide.id === "1" && <Search size={20} className="text-white" />}
                {guide.id === "2" && <ShieldCheck size={20} className="text-white" />}
                {guide.id === "3" && <MapPin size={20} className="text-white" />}
              </div>
              <h3 className="text-lg font-bold mb-3">{guide.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{guide.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}