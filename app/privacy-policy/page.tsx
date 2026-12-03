import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Privacy Policy | ${COMPANY.name}`,
  description: `Privacy Policy for ${COMPANY.name}, Islamabad, Pakistan.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl space-y-6 text-sm text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Effective Year: {COMPANY.copyrightYear}</p>

        <h2 className="text-lg font-semibold text-slate-900">1. Data Controller</h2>
        <p>
          {COMPANY.name} (SECP CUIN {COMPANY.sepuCuin}, FBR NTN {COMPANY.fbrNtn}),
          located at {COMPANY.address}, respects your privacy and handles personal
          information in accordance with applicable Pakistani and international
          data protection principles.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">2. Information We Collect</h2>
        <p>
          This static website does not run background tracking databases. Any
          details you enter in the contact form (name, email, phone, company,
          message) are validated locally in your browser to prepare your direct
          email or WhatsApp inquiry.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">3. Local Storage & Cookies</h2>
        <p>
          We store only your cookie consent preference in browser storage. No
          third-party advertising trackers are used.
        </p>

        <h2 className="text-lg font-semibold text-slate-900">4. Contact for Privacy Requests</h2>
        <p>
          For data access or deletion inquiries, email{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-cobalt underline">
            {COMPANY.email}
          </a>{" "}
          or call{" "}
          <a href={`tel:${COMPANY.phone}`} className="text-cobalt underline">
            {COMPANY.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
