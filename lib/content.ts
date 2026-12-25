import type { GlyphName } from "@/components/ui/HexGlyph";

/** All homepage copy lives here so it can be edited without touching layout. */

export const CONTACT_EMAIL = "hello@aigenieus.com";
export const CONTACT_HREF = "/get-started";

export const ecosystem = [
  { name: "Claude", role: "Reasoning and long documents" },
  { name: "GPT", role: "Language, vision and voice" },
  { name: "Gemini", role: "Multimodal understanding" },
  { name: "Llama", role: "Open models you can host yourself" },
  { name: "MCP", role: "Connecting agents to your tools" },
  { name: "LangGraph", role: "Coordinating multi-step agents" },
  { name: "Python", role: "Everything custom" },
  { name: "Postgres", role: "Dependable records" },
  { name: "Pinecone", role: "Search by meaning" },
  { name: "Snowflake", role: "Company-wide data" },
  { name: "n8n", role: "Visual workflows" },
  { name: "Temporal", role: "Jobs that must never drop" },
];

export type Scenario = { prompt: string; tasks: string[]; reply: string };

export const agents: { name: string; job: string; tone: string; scenarios: Scenario[] }[] = [
  {
    name: "Concierge",
    job: "Looks after your customers across chat, email and phone, and hands over to a person when it should.",
    tone: "#6f9bff",
    scenarios: [
      {
        prompt: "My order says delivered but it isn’t here",
        tasks: ["Found the order", "Read the courier’s delivery note", "Checked replacement stock"],
        reply: "Sorry about that. The courier left it with your neighbour at number 14. If it isn’t there, I can send a replacement today.",
      },
      {
        prompt: "Can I move my appointment to Friday?",
        tasks: ["Opened the booking", "Checked Friday’s calendar", "Held the 10:30 slot"],
        reply: "Friday at 10:30 is free and I’m holding it for you. Shall I confirm the change?",
      },
    ],
  },
  {
    name: "Analyst",
    job: "Reads across your systems, does the comparison nobody has time for and shows its working.",
    tone: "#dfe6ef",
    scenarios: [
      {
        prompt: "Why did support costs rise last month?",
        tasks: ["Compared ticket volumes", "Grouped tickets by topic", "Traced the spike to a release"],
        reply: "Mostly one topic. Password resets doubled after the login change, and each one is handled by hand. A self-serve link would cover most of them.",
      },
      {
        prompt: "Summarise this contract for me",
        tasks: ["Read all 42 pages", "Compared it with your standard terms", "Marked three differences"],
        reply: "It’s close to your standard terms. Three clauses differ: payment timing, liability and renewal. I’ve linked each one to its page.",
      },
    ],
  },
  {
    name: "Operator",
    job: "Carries out multi-step jobs inside your tools, asks before anything costly and logs every step.",
    tone: "#a99dff",
    scenarios: [
      {
        prompt: "Onboard Priya, she starts Monday",
        tasks: ["Created her accounts", "Booked the first-week calendar", "Prepared a laptop order"],
        reply: "Accounts and calendar are ready. The laptop order needs your approval before I place it.",
      },
      {
        prompt: "Chase the overdue invoices",
        tasks: ["Listed overdue accounts", "Skipped two under dispute", "Drafted a reminder for each"],
        reply: "The reminders are drafted and waiting for you. I left out two accounts with open disputes.",
      },
    ],
  },
];

export const workflow = [
  { id: "inbox", label: "Inbox", detail: "A supplier invoice arrives by email, in whatever format the supplier uses." },
  { id: "read", label: "Read", detail: "The agent pulls out the supplier, amounts and line items." },
  { id: "match", label: "Match", detail: "Each line is checked against the purchase order and delivery note." },
  { id: "approve", label: "Approve", detail: "A clean match goes straight through, within limits you set." },
  { id: "ask", label: "Ask", detail: "Something is off, so a person gets one clear question, not a pile of paperwork." },
  { id: "flag", label: "Flag", detail: "Duplicates and changed bank details are stopped and sent for review." },
  { id: "file", label: "File", detail: "Posted to accounts, archived and logged, ready for audit." },
];

export const industries = [
  {
    name: "Logistics",
    body: "Shipping paperwork read on arrival. Delays spotted early, and customers told before they ask.",
    image: "/images/volt-industry-logistics.webp",
    alt: "A line of blue light routing through a container port at night",
  },
  {
    name: "Healthcare",
    body: "Referrals sorted, notes drafted and appointments confirmed. Clinicians make every clinical call.",
    image: "/images/volt-industry-health.webp",
    alt: "A quiet operating theatre lit by two surgical lamps",
  },
  {
    name: "Retail",
    body: "Product questions answered at midnight. Returns handled, stock gaps flagged.",
    image: "/images/volt-industry-retail.webp",
    alt: "A folded blue sweater on the stone counter of a dark clothing store",
  },
  {
    name: "Finance",
    body: "Statements reconciled and documents checked, with a trail an auditor can follow.",
    image: "/images/volt-industry-finance-2.webp",
    alt: "A stone and glass atrium with a ribbon of blue light spiralling through it",
  },
];

export const reasons = [
  { title: "Proof first", body: "We build a small working version on your own data before you commit to anything bigger.", image: "/images/volt-solution-systems.webp" },
  { title: "Nothing hidden", body: "Answers cite their sources and every action is logged, so you can always see why.", image: "/images/volt-solution-knowledge.webp" },
  { title: "Free to switch", body: "Models change quickly. We design so you can swap one for a better one.", image: "/images/volt-solution-integration.webp" },
  { title: "Still here after", body: "We stay after launch to review mistakes, tune the system and find the next job for it.", image: "/images/volt-about-studio.webp" },
];

export const processSteps = [
  { title: "Listen", body: "We sit with the people doing the work, find where the hours go and agree what better looks like." },
  { title: "Prove", body: "We build a small version on real examples and measure it against how you work today." },
  { title: "Release", body: "It goes live with a few people first, with approvals and limits in place, then opens to everyone." },
  { title: "Refine", body: "We study what it got wrong, improve it and look for the next task worth handing over." },
];

/** `glyph` picks the symbol drawn beside each question; see components/ui/HexGlyph.tsx. */
export const faqs: { glyph: GlyphName; q: string; a: string }[] = [
  { glyph: "arrow", q: "Where should we start?", a: "With one task that is frequent, tedious and easy to check. It gives you a result quickly and shows everyone what good looks like. We’ll help you choose it in the first conversation." },
  { glyph: "lock", q: "Is our data used to train public models?", a: "We design around keeping it private. That means business-grade model access, or models hosted in your own cloud when your data can’t leave it. We agree the setup with you before any data moves." },
  { glyph: "plug", q: "Will it work with the software we already have?", a: "Usually, yes. If a tool has an API, an export or even just an inbox, there’s normally a way in. We check this before proposing a build." },
  { glyph: "pause", q: "What happens when the AI gets something wrong?", a: "We plan for it. Risky actions wait for a person, answers show their sources, and every step is logged so mistakes can be found and corrected." },
  { glyph: "person", q: "Do we need a technical team?", a: "No. We handle the build and the upkeep. If you do have developers, we’ll work alongside them and hand over documented code." },
  { glyph: "steps", q: "How is a project priced?", a: "By scope, after we’ve understood the task. You’ll see the cost of the pilot before it starts, and decide on the rest once you’ve seen it work." },
];

/** Illustrative figures for the product demo. The interface labels them as sample data. */
export const sample = {
  daily: [212, 248, 236, 281, 304, 142, 118, 296, 322, 341, 318, 372, 176, 151].map((value, i) => ({ day: i + 1, value })),
  agents: [
    { name: "Concierge", value: 1840 },
    { name: "Operator", value: 1106 },
    { name: "Analyst", value: 571 },
  ],
  runs: [
    { task: "Invoice 2041 matched to its purchase order", agent: "Operator", state: "Done" },
    { task: "Refund request over the set limit", agent: "Concierge", state: "Needs you" },
    { task: "Weekly sales summary", agent: "Analyst", state: "Running" },
    { task: "Delivery address corrected", agent: "Concierge", state: "Done" },
    { task: "New starter accounts created", agent: "Operator", state: "Done" },
    { task: "Supplier bank details changed", agent: "Operator", state: "Needs you" },
  ],
  approvals: [
    { title: "Order a laptop for Priya", why: "Purchases above the limit wait for a person.", agent: "Operator" },
    { title: "Refund a damaged delivery", why: "The photo shows a crushed box. Policy allows a full refund.", agent: "Concierge" },
    { title: "Pay a supplier with new bank details", why: "The account number changed since the last invoice.", agent: "Operator" },
  ],
};
