import { ReactNode } from "react";

export const metadata = {
  title: "Demo Tools | AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  description: "Interactive demo tools: Business Invoicing, Project Scope Planner, and QA Bug Tracker. No signup required.",
  alternates: { canonical: "/demo" },
};

export default function DemoLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}