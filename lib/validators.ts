export function sanitize(value: string): string {
  return value.replace(/<[^>]*>?/gm, "").replace(/[<>"'&]/g, (c) => {
    const map: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
      "&": "&amp;",
    };
    return map[c] ?? c;
  });
}

export function isValidEmail(value: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(value.trim());
}

const PAKISTAN_MOBILE_RE = /^\+92\s?3\d{2}\s?\d{3}\s?\d{4}$/;

export function isValidPhone(value: string): boolean {
  const normalized = value.replace(/\s/g, "");
  return PAKISTAN_MOBILE_RE.test(normalized);
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  hp?: string; // honeypot
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  form?: string;
}

export const MAX_LENGTHS = {
  name: 100,
  email: 200,
  phone: 30,
  company: 150,
  service: 100,
  message: 2000,
};

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.length > MAX_LENGTHS.name)
    errors.name = `Name must be ${MAX_LENGTHS.name} characters or fewer.`;

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!isValidEmail(values.email)) errors.email = "Enter a valid email address.";
  else if (values.email.length > MAX_LENGTHS.email)
    errors.email = `Email must be ${MAX_LENGTHS.email} characters or fewer.`;

  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  else if (!isValidPhone(values.phone))
    errors.phone = "Enter a valid phone number (e.g. +92 323 5946366).";

  if (values.company.length > MAX_LENGTHS.company)
    errors.company = `Company must be ${MAX_LENGTHS.company} characters or fewer.`;

  if (!values.service.trim()) errors.service = "Please select a service.";
  else if (values.service.length > MAX_LENGTHS.service)
    errors.service = `Service must be ${MAX_LENGTHS.service} characters or fewer.`;

  if (!values.message.trim()) errors.message = "Message is required.";
  else if (values.message.length > MAX_LENGTHS.message)
    errors.message = `Message must be ${MAX_LENGTHS.message} characters or fewer.`;

  if (values.hp && values.hp.trim()) errors.form = "Submission rejected.";

  return errors;
}
