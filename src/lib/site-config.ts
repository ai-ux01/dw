/**
 * Public site configuration from environment. Values are safe to expose to the client.
 * Set in `.env.local` for production (see `.env.example`).
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (raw?.trim()) return raw.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export function getContactEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@example.com";
}

export function getSocialLinkedIn(): string {
  const v = process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN?.trim();
  if (v) return v;
  return "https://www.linkedin.com";
}

export function getSocialX(): string {
  const v = process.env.NEXT_PUBLIC_SOCIAL_X?.trim();
  if (v) return v;
  return "https://x.com";
}

export const SITE_NAME = "DigitalSphere";
