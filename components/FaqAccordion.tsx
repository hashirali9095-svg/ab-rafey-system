"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How is AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED registered?",
    a: "We are incorporated with SECP (CUIN 0359741, 06 October 2026) and registered with FBR (NTN K337955-5, Active, RTO Islamabad).",
  },
  {
    q: "What services do you provide?",
    a: "Custom software development, IT consultancy, system analysis, QA testing, IT and telecom outsourcing, and computer sciences R&D.",
  },
  {
    q: "Where is your office located?",
    a: "Flat No 1, First Floor, Juniper Tower, Upper Banigala, Islamabad, Islamabad Capital Territory, Pakistan.",
  },
  {
    q: "How can I request a project proposal?",
    a: "Use our Contact page form, call +92 323 5946366, or email ar15019095@gmail.com with your project scope.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 bg-gray-50 border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-lg border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-900"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-steel transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
