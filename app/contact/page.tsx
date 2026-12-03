"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, Phone, Send, MessageSquare } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/constants";
import {
  ContactFormErrors,
  ContactFormValues,
  MAX_LENGTHS,
  sanitize,
  validateContactForm,
} from "@/lib/validators";

const INIT: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: SERVICES[0].title,
  message: "",
  hp: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormValues>(INIT);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [cooldown, setCooldown] = useState(0);
  const [nums, setNums] = useState<[number, number]>([3, 5]);
  const [captcha, setCaptcha] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (cooldown > 0) {
      setErrors({ form: `Please wait ${cooldown}s before sending again.` });
      setStatus("error");
      return;
    }
    const clean: ContactFormValues = {
      name: sanitize(form.name),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: sanitize(form.company),
      service: sanitize(form.service),
      message: sanitize(form.message),
      hp: form.hp,
    };
    const errs = validateContactForm(clean);
    if (Number(captcha.trim()) !== nums[0] + nums[1]) {
      errs.form = "Verification answer is incorrect.";
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus("error");
      return;
    }
    setErrors({});
    const api = process.env.NEXT_PUBLIC_API_URL;
    if (api) {
      try {
        const res = await fetch(`${api}/api/v1/inquiries`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": crypto.randomUUID(),
          },
          body: JSON.stringify(clean),
        });
        if (!res.ok) throw new Error("Request failed");
      } catch {
        setErrors({ form: "Server unreachable. Use Email or WhatsApp below." });
        setStatus("error");
        return;
      }
    }
    setStatus("success");
    setCooldown(30);
    setNums([Math.floor(Math.random() * 8) + 2, Math.floor(Math.random() * 8) + 2]);
    setCaptcha("");
  }

  const mailHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Inquiry: ${form.service}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nCompany: ${form.company}\n\n${form.message}`
  )}`;

  return (
    <section className="px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Contact Us</h1>
        <p className="text-slate-600 mb-10 max-w-2xl">
          Reach {COMPANY.name} directly by phone, email, WhatsApp, or the form
          below.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <a
              href={`tel:${COMPANY.phone}`}
              className="block rounded-lg border border-slate-200 bg-white p-5 hover:border-cobalt"
            >
              <Phone size={18} className="text-steel mb-2" />
              <p className="text-xs uppercase text-slate-500">Phone</p>
              <p className="text-sm font-semibold">{COMPANY.phoneDisplay}</p>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="block rounded-lg border border-slate-200 bg-white p-5 hover:border-cobalt"
            >
              <Mail size={18} className="text-steel mb-2" />
              <p className="text-xs uppercase text-slate-500">Email</p>
              <p className="text-sm font-semibold break-all">{COMPANY.email}</p>
            </a>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-slate-200 bg-white p-5 hover:border-cobalt"
            >
              <MessageSquare size={18} className="text-steel mb-2" />
              <p className="text-xs uppercase text-slate-500">WhatsApp</p>
              <p className="text-sm font-semibold">{COMPANY.phoneDisplay}</p>
            </a>
            <div className="rounded-lg border border-slate-200 bg-gray-50 p-5">
              <MapPin size={18} className="text-steel mb-2" />
              <p className="text-xs uppercase text-slate-500 mb-1">Office</p>
              <p className="text-xs text-slate-700 leading-relaxed">
                {COMPANY.address}
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="md:col-span-2 rounded-lg border border-slate-200 bg-white p-6 space-y-4"
          >
            {status === "success" ? (
              <div className="rounded-md border border-sky-200 bg-sky-50 p-4 text-sm text-slate-800">
                Inquiry validated.{" "}
                <a href={mailHref} className="font-semibold text-cobalt underline">
                  Click here to send via Email
                </a>{" "}
                or{" "}
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cobalt underline"
                >
                  open WhatsApp
                </a>
                .
              </div>
            ) : null}

            {status === "error" && errors.form ? (
              <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {errors.form}
              </div>
            ) : null}

            <input
              type="text"
              name="hp"
              value={form.hp}
              onChange={(e) => setForm({ ...form, hp: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Name *</label>
                <input
                  type="text"
                  maxLength={MAX_LENGTHS.name}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.name ? (
                  <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                ) : null}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email *</label>
                <input
                  type="email"
                  maxLength={MAX_LENGTHS.email}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.email ? (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Phone *</label>
                <input
                  type="tel"
                  placeholder="+92 323 5946366"
                  maxLength={MAX_LENGTHS.phone}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.phone ? (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                ) : null}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Company</label>
                <input
                  type="text"
                  maxLength={MAX_LENGTHS.company}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Service *</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Message *</label>
              <textarea
                rows={4}
                maxLength={MAX_LENGTHS.message}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              {errors.message ? (
                <p className="text-xs text-red-600 mt-1">{errors.message}</p>
              ) : null}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Verification: What is {nums[0]} + {nums[1]}? *
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                className="w-32 rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={cooldown > 0}
              className="inline-flex items-center gap-2 rounded-md bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-steel disabled:opacity-50"
            >
              <Send size={15} />
              {cooldown > 0 ? `Wait ${cooldown}s` : "Validate & Prepare Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
