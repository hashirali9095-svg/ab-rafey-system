export const metadata = {
  title: "Pre-Launch QA and Security Checklist for Business Web Apps",
  description:
    "Five concrete checks to perform before launching a business web app: Input Validation & XSS Protection, No Exposed Secrets, Security Headers & HTTPS, Mobile & Cross-Viewport Testing, and Broken Link & Error Handling Audit.",
  alternates: { canonical: "/guides/pre-launch-qa-security-checklist" },
};

export default function PreLaunchQASecurityChecklist() {
  return (
    <article className="prose prose-inmax max-w-none">
      <h1 className="text-3xl md:text-5xl font-bold mb-8">
        Pre-Launch QA and Security Checklist for Business Web Apps
      </h1>

      <h2 className="text-2xl md:text-3xl font-bold mb-6">1. Input Validation & XSS Protection</h2>
      <p className="text-slate-600 leading-relaxed mb-4">
        Ensure all user inputs are strictly validated and sanitized on the server side. Never trust client-side input. Strip HTML tags and special characters, and enforce expected data formats to prevent cross-site scripting (XSS) attacks.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold mb-6">2. No Exposed Secrets</h2>
      <p className="text-slate-600 leading-relaxed mb-4">
        Audit the application for any accidentally committed credentials, API keys, or configuration details. Verify that .env files, database connection strings, and secret keys are never included in the deployed bundle or source code repository.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold mb-6">3. Security Headers & HTTPS</h2>
      <p className="text-slate-600 leading-relaxed mb-4">
        Verify that the web server responds with the security headers: X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy, and Strict-Transport-Security: max-age=31536000 with includeSubDomains. Ensure HTTPS is enforced across all pages with a valid certificate.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold mb-6">4. Mobile & Cross-Viewport Testing</h2>
      <p className="text-slate-600 leading-relaxed mb-4">
        Test the application across all critical viewports: 320px, 375px, 768px, and 1440px. Confirm that there is no horizontal scrolling (overflow-x: hidden), that touch targets are appropriately sized, and that the layout remains functional and legible on mobile devices without zooming or horizontal scrolling.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold mb-6">5. Broken Link & Error Handling Audit</h2>
      <p className="text-slate-600 leading-relaxed mb-4">
        Audit all internal and external links to confirm they resolve correctly. Verify that custom error pages (such as 404 Not Found) are in place and that no raw error messages or stack traces are displayed to end users. Confirm that fallback mechanisms, such as mailto or phone links, are functional.
      </p>

      <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-slate-200">
        <h3 className="text-xl font-bold mb-4">Ready for launch?</h3>
        <p className="text-slate-600 mb-4">
          AB RAFEY SYSTEM (SMC-PRIVATE) LIMITED helps you validate web applications against these pre-launch security and QA checklists.
        </p>
        <div className="flex gap-3">
          <a
            href="/services?service=QA%20Testing"
            className="rounded-md bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-steel transition-colors"
            aria-label="Learn about QA testing services"
          >
            Learn about our QA services
          </a>
          <a
            href="https://wa.me/923235946366"
            className="rounded-md border border-cobalt px-5 py-2.5 text-sm font-semibold text-cobalt hover:bg-cobalt-100 transition-colors"
            aria-label="WhatsApp us"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}