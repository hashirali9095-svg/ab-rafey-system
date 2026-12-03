import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Services | ${COMPANY.name}`,
  description:
    "Explore the 6 SECP-registered software development, IT consultancy, QA, outsourcing, and R&D services.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl">
            Core technology services registered under the SECP Memorandum of
            Association for {COMPANY.name}.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((svc, i) => (
            <article
              key={svc.id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-md bg-cobalt text-white flex items-center justify-center">
                    <Layers size={18} />
                  </div>
                  <span className="text-xs font-semibold text-steel">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-2">{svc.title}</h2>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {svc.summary}
                </p>
                <ul className="space-y-2 mb-6">
                  {svc.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-steel shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(svc.title)}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-cobalt px-4 py-2.5 text-xs font-semibold text-white hover:bg-steel transition-colors"
              >
                Inquire about this service <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
