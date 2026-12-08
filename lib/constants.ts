export const COMPANY = {
  name: "AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED",
  sepuCuin: "0359741",
  fbrNtn: "K337955-5",
  address:
    "Flat No 1, First Floor, Juniper Tower, Upper Banigala, Islamabad, Islamabad Capital Territory, Pakistan",
  phone: "+923235946366",
  phoneDisplay: "+92 323 5946366",
  email: "ar15019095@gmail.com",
  whatsapp: "https://wa.me/923235946366",
  copyrightYear: 2026,
  incorporated: "06 October 2026",
  location: "Islamabad",
} as const;

export const SERVICES = [
  {
    id: "custom-software",
    title: "Custom Software Development & Programming",
    summary:
      "Bespoke software development and programming tailored to business requirements, from web applications to desktop tools.",
    deliverables: [
      "Requirements analysis and specification",
      "Custom application development",
      "Code review and deployment support",
    ],
  },
  {
    id: "it-consultancy",
    title: "IT Consultancy & Project Management",
    summary:
      "IT consultancy and project management to plan, execute, and deliver technology initiatives on time and within scope.",
    deliverables: [
      "Technology roadmap and advisory",
      "Project planning and execution",
      "Stakeholder coordination and reporting",
    ],
  },
  {
    id: "system-analysis",
    title: "System Analysis & Architecture Design",
    summary:
      "System analysis and architecture design to define scalable, maintainable system structures before development begins.",
    deliverables: [
      "Current-state system analysis",
      "Target architecture design",
      "Integration and interface specification",
    ],
  },
  {
    id: "qa-testing",
    title: "Software Testing & Quality Assurance (QA)",
    summary:
      "Software testing and quality assurance to verify functionality, performance, and reliability before release.",
    deliverables: [
      "Test planning and case design",
      "Functional and regression testing",
      "Defect tracking and QA sign-off",
    ],
  },
  {
    id: "it-outsourcing",
    title: "IT & Telecommunication Outsourcing Services",
    summary:
      "IT and telecommunication outsourcing services so organizations can focus on core operations while we manage technology delivery.",
    deliverables: [
      "Outsourced IT operations support",
      "Telecom infrastructure support",
      "Service-level agreement management",
    ],
  },
  {
    id: "cs-rd",
    title: "Computer Sciences Research & Development",
    summary:
      "Computer sciences research and development to explore new methods, algorithms, and technologies for client problems.",
    deliverables: [
      "Feasibility studies and prototyping",
      "Algorithm research and evaluation",
      "R&D reporting and recommendations",
    ],
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/demo", label: "Demo" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
] as const;

export const PROJECT_TYPES = [
  { value: "web-app", label: "Web Application" },
  { value: "mobile-app", label: "Mobile Application" },
  { value: "api-service", label: "API Service" },
  { value: "enterprise-system", label: "Enterprise System" },
] as const;

export const TEAM_SIZES = [
  { value: 2, label: "2-3 People" },
  { value: 5, label: "4-6 People" },
  { value: 8, label: "7-10 People" },
  { value: 12, label: "11-15 People" },
] as const;

export const MODULES = [
  { id: "frontend", name: "Frontend UI" },
  { id: "backend", name: "Backend API" },
  { id: "database", name: "Database Design" },
  { id: "auth", name: "Authentication" },
  { id: "payments", name: "Payment Integration" },
  { id: "analytics", name: "Analytics" },
] as const;
