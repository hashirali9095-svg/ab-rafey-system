# CLAUDE.md - Master Specification for AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED Corporate Website

This file is the complete master specification. It defines the Product Requirements, Technical Requirements, UI/UX Design System, Security Rules, and Launch Checklist. Build code strictly against this document. Never invent requirements, fake metrics, fake reviews, fake logos, or AI-generated copy or imagery.

---

# 1. PRODUCT REQUIREMENTS DOCUMENT (PRD) - VERIFIED COMPANY DATA

Use ONLY the verified legal and contact details below. Never invent additional facts.

## 1.1 Verified Legal Data

- Legal Company Name: AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED
- SECP Incorporation / CUIN: 0359741 (Incorporated: 06 October 2026, Islamabad)
- FBR NTN / Registration No: K337955-5 (Income Tax Status: Active, RTO Islamabad)
- Registered Office Address: Flat No 1, First Floor, Juniper Tower, Upper Banigala, Islamabad, Islamabad Capital Territory, Pakistan
- Official Phone / WhatsApp: +92 323 5946366 (clickable `tel:+923235946366`; clickable WhatsApp link)
- Official Email: ar15019095@gmail.com (clickable `mailto:ar15019095@gmail.com`)
- Copyright Year: 2026

## 1.2 Core Services (per SECP Memorandum of Association)

1. Custom Software Development & Programming
2. IT Consultancy & Project Management
3. System Analysis & Architecture Design
4. Software Testing & Quality Assurance (QA)
5. IT & Telecommunication Outsourcing Services
6. Computer Sciences Research & Development

## 1.3 Required Pages

1. `/` (Home: clear value proposition hero, core services grid, SECP/FBR verified corporate trust section, process workflow, FAQ accordion, direct CTA)
2. `/about` (Company overview, SECP CUIN 0359741 & FBR NTN K337955-5 verification details, mission, Islamabad headquarters)
3. `/services` (Detailed breakdown of the 6 registered services with clear deliverables and direct inquiry CTAs)
4. `/contact` (Direct contact cards with clickable phone/email/WhatsApp, office location details, and validated inquiry form with success & error states)
5. `/privacy-policy` (Comprehensive Privacy Policy compliant with Pakistani/international data protection standards)
6. `/terms` (Comprehensive Terms & Conditions governing service engagements and website usage)
7. `/not-found` (Custom 404 error page with navigation back to Home)

## 1.4 Functional / UI Rules (ZERO TOLERANCE)

- No purple, violet, or neon AI-template gradients anywhere.
- No `rounded-full` on buttons. Use sharp architectural button corners (`rounded-md` or `rounded-lg`, max 6-8px radius).
- No em-dash character (`—`) anywhere in copy, headings, or UI text. Use commas, colons, or standard hyphens.
- No emoji icons anywhere in the UI. Use clean, uniform `lucide-react` stroke icons only.
- No fake metrics, fake reviews, fake counters, or fake client logos.
- No AI slop copy (cliches like "Unlock your digital potential", "Revolutionize your business", "Seamless synergy") and no vague hero text.
- No AI slop photos (stock/AI photos of people shaking hands or glowing brains). Use clean geometric SVG diagrams, architectural grids, and typography-driven cards.
- No parallax, no custom cursor trails, no heavy scroll-jacking animations. Subtle transitions only (150ms-200ms CSS hover states).
- No "Made with AI" branding anywhere in code, comments, footer, or metadata.

---

# 2. TECHNICAL REQUIREMENTS DOCUMENT (TRD) & ZERO-HACK SECURITY ARCHITECTURE

## 2.1 Framework & Stack

- Next.js with App Router, static export (`output: 'export'`).
- React, TypeScript, Tailwind CSS, `lucide-react` for crisp SVG icons.

## 2.2 Zero-Backend & Zero-`.env` Architecture

- Do NOT create a `.env` file, database, admin login page (`/admin`), or server-side API routes that store secrets.
- All configuration is static and public-safe. `/.env` requests return 404 and zero secrets can ever leak in client bundles or builds.
- `next.config.mjs` must set `output: 'export'` and `images: { unoptimized: true }`.

## 2.3 Form Security & Validation

- Strict client-side input validation and sanitization (strip HTML/script tags to prevent XSS, enforce max character lengths, validate email format and phone format).
- Include a honeypot anti-spam field.
- Rate-limit form submissions on the client (cooldown timer).
- Clear Success and Error alert states.
- Fallback direct `mailto:` / WhatsApp submission.

## 2.4 Security Headers & Hardening Files (in `/public`)

`public/_headers` must enforce:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `Content-Security-Policy` restricting scripts, frames, and objects.

Also create `public/robots.txt` and `public/sitemap.xml` for SEO.

## 2.5 Dependencies

Keep `package.json` minimal and audited (`npm audit` clean); install zero unnecessary packages.

---

# 3. UI/UX DESIGN SYSTEM

Palette (authoritative corporate palette, no purple/violet/neon):
- Deep Midnight Slate: `#0F172A`
- Crisp White: `#FFFFFF`
- Cool Light Gray: `#F8FAFC`
- Slate Border: `#E2E8F0`
- Deep Cobalt / Steel Blue: `#1E40AF` / `#0369A1` as the primary accent.

Buttons: sharp corners only (no `rounded-full`).
Typography: clean, architectural, typography-driven cards. Icons: `lucide-react` stroke icons only.
Layout: responsive; no horizontal scrolling; no mobile overflow at 320, 375, 768, and 1440px viewports.

---

# 4. MANDATORY FUNCTIONAL, MOBILE, SEO & LAUNCH CHECKLIST

Before finishing, verify and implement every item:

- Brand Identity: Custom geometric SVG logo (`AB` monogram) in header & footer; logo links to `/`; custom SVG/ICO favicon configured in metadata.
- Navigation & Mobile UX: Responsive desktop navbar + working mobile hamburger menu drawer; zero horizontal scrolling (`overflow-x: hidden`); no unused nav links.
- Clickable Contacts: Every instance of `+92 323 5946366` is a clickable `tel:` link; every instance of `ar15019095@gmail.com` is a clickable `mailto:` link.
- SEO & Accessibility: Unique `<title>` and `<meta name="description">` on every page; canonical URLs; OpenGraph social share tags; semantic HTML (`<header>`, `<main>`, `<nav>`, `<footer>`, proper `<h1>`-`<h3>` hierarchy); `alt` text on all visual elements; ARIA labels on interactive buttons; lightweight, non-intrusive GDPR/cookie consent banner.
- Build & Audit: Run `npm run build` and verify zero errors, zero broken internal links, zero placeholder text (`Lorem ipsum`, `[Insert ...]`), and exact copyright year `2026`.
