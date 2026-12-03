import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Contact Us | ${COMPANY.name}`,
  description: `Contact ${COMPANY.name} in Islamabad by phone (+92 323 5946366), email, WhatsApp, or inquiry form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
