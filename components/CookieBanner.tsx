"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const KEY = "ab_rafey_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function accept(choice: string) {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-4 shadow-lg"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs text-slate-600">
          <ShieldCheck size={18} className="text-steel shrink-0 mt-0.5" />
          <p>
            We use essential storage only for basic site preferences. Read our{" "}
            <Link href="/privacy-policy" className="text-cobalt underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => accept("essential")}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => accept("accepted")}
            className="rounded-md bg-cobalt px-3 py-1.5 text-xs font-semibold text-white hover:bg-steel"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
