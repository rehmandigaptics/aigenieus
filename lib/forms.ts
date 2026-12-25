import { CONTACT_EMAIL } from "@/lib/content";

export const required = (value: string, message: string) => (value.trim() ? undefined : message);

export const checkEmail = (value: string) => {
  if (!value.trim()) return "Add your email so we can reply.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? undefined : "That email looks incomplete. Check for a missing @ or ending.";
};

/** Hands a finished message to the visitor's own email app. Nothing is sent from this site. */
export const mailto = (subject: string, body: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Drops empty entries so only real problems remain. */
export const problems = <T extends string>(errors: Partial<Record<T, string | undefined>>) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as Partial<Record<T, string>>;
