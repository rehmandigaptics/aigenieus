import type { Metadata } from "next";
import { images, type ImageKey } from "@/lib/images";

/** Set NEXT_PUBLIC_SITE_URL when the site moves to its final domain. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aigenieus.com";

export type SiteLink = { href: string; label: string; note: string };

export const solutionLinks: SiteLink[] = [
  { href: "/solutions/ai-agent-development", label: "AI agent development", note: "Software that finishes the job, not just the sentence" },
  { href: "/solutions/business-process-automation", label: "Business process automation", note: "Work that moves itself from step to step" },
  { href: "/solutions/generative-ai", label: "Generative AI solutions", note: "First drafts in your voice, from your facts" },
  { href: "/solutions/chatbots-virtual-assistants", label: "Chatbots and virtual assistants", note: "Conversations that end with an answer" },
  { href: "/solutions/custom-ai-software", label: "Custom AI software", note: "Built when nothing off the shelf fits" },
  { href: "/solutions/ai-consulting-strategy", label: "AI consulting and strategy", note: "What to do first, and what to leave alone" },
];

export const industryLinks: SiteLink[] = [
  { href: "/industries/healthcare", label: "Healthcare", note: "Less paperwork between clinician and patient" },
  { href: "/industries/real-estate", label: "Real estate", note: "Every enquiry answered while it’s still warm" },
  { href: "/industries/ecommerce", label: "E-commerce", note: "From product question to returned parcel" },
  { href: "/industries/finance", label: "Finance", note: "Checked, matched and ready for audit" },
  { href: "/industries/education", label: "Education", note: "More time for teaching" },
  { href: "/industries/professional-services", label: "Professional services", note: "Your firm’s knowledge, within reach" },
];

export const companyLinks: SiteLink[] = [
  { href: "/about", label: "About us", note: "Who we are and how we work" },
  { href: "/product", label: "Product", note: "One place to watch your agents" },
  { href: "/process", label: "Our process", note: "From first call to finished work" },
  { href: "/faqs", label: "FAQs", note: "Straight answers" },
  { href: "/contact", label: "Contact us", note: "Talk to the people who build" },
  { href: "/get-started", label: "Get started", note: "Shape your first project" },
];

export const legalLinks: SiteLink[] = [
  { href: "/privacy-policy", label: "Privacy policy", note: "" },
  { href: "/terms-and-conditions", label: "Terms and conditions", note: "" },
];

/** Main navigation. Entries with `children` open a panel. */
export const mainNav: { href: string; label: string; children?: SiteLink[]; lead?: string }[] = [
  { href: "/solutions", label: "Solutions", children: solutionLinks, lead: "See all solutions" },
  { href: "/industries", label: "Industries", children: industryLinks, lead: "See all industries" },
  { href: "/product", label: "Product" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const allPaths = ["/", "/solutions", "/industries", ...[...solutionLinks, ...industryLinks, ...companyLinks, ...legalLinks].map((l) => l.href)];

export function pageMeta(path: string, title: string, description: string, image?: ImageKey): Metadata {
  const shot = image && images[image];
  const full = `${title} | aigenieus`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: "aigenieus", type: "website", ...(shot && { images: [{ url: shot.src, alt: shot.alt }] }) },
    twitter: { card: shot ? "summary_large_image" : "summary" },
  };
}
