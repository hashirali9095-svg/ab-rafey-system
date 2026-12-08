"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Share2 } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { Logo } from "@/components/Logo";

const contactLinks = [
  {
    label: "Phone / WhatsApp",
    href: `tel:${COMPANY.phone}`,
    ariaLabel: `Call ${COMPANY.phoneDisplay}`,
    icon: <Phone size={16} />,
  },
  {
    label: "Email",
    href: `mailto:${COMPANY.email}`,
    ariaLabel: `Email ${COMPANY.email}`,
    icon: <Mail size={16} />,
  },
  {
    label: "WhatsApp",
    href: COMPANY.whatsapp,
    ariaLabel: "Open WhatsApp chat",
    icon: <Share2 size={16} />,
  },
];

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Logo className="mb-4" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Registered IT and software development company based in Islamabad,
              Pakistan.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              {contactLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                    aria-label={item.ariaLabel}
                    rel={item.href.startsWith("https://wa.me") ? "noopener" : undefined}
                    target={item.href.startsWith("https://wa.me") ? "_blank" : undefined}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Address
            </h3>
            <address className="text-sm text-slate-400 leading-relaxed font-normal">
              <MapPin size={14} className="mr-2 text-steel" />
              {COMPANY.address}
            </address>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {COMPANY.copyrightYear} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            SECP CUIN {COMPANY.sepuCuin} &bull; FBR NTN {COMPANY.fbrNtn}
          </p>
        </div>
      </div>
    </footer>
  );
}
