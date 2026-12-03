import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${COMPANY.name}`,
  description: `Terms and Conditions governing services and website usage for ${COMPANY.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl space-y-6 text-sm text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-bold text-slate-900">Terms &amp; Conditions</h1>
        <p className="text-xs text-slate-500">Effective Year: {COMPANY.copyrightYear}</p>

        <h2 className="text-lg font-semibold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing this website operated by {COMPANY.name} (SECP CUIN{" "}
          {COMPANY.sepuCuin}), you agree to these Terms and Conditions.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">2. Scope of Services</h2>
        <p>
          All software development, IT consultancy, system analysis, QA testing,
          outsourcing, and R&amp;D engagements are governed by separate written
          statements of work signed by both parties.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">3. Intellectual Property</h2>
        <p>
          Website content, branding, and custom code remain the property of{" "}
          {COMPANY.name} unless explicitly transferred under a client agreement.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">4. Governing Law & Contact</h2>
        <p>
          These terms are governed by the laws of Pakistan. Questions may be sent
          to{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-cobalt underline">
            {COMPANY.email}
          </a>{" "}
          or{" "}
          <a href={`tel:${COMPANY.phone}`} className="text-cobalt underline">
            {COMPANY.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
