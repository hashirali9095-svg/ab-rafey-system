import { ReactNode } from "react";

export const metadata = {
  title: "Guides | AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  description:
    "SECP-registered IT and software development guides from Islamabad. How-to articles on software scoping, QA security checklists, and verifying IT partners in Pakistan.",
  alternates: { canonical: "/guides" },
};

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}