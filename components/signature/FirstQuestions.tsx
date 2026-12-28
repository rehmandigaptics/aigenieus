"use client";

import { useState } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

/** Gaps in a sample of records: row, then which of its five fields are empty. */
const GAPS: Record<number, number[]> = { 1: [3], 3: [1, 4], 4: [2] };
const FIELDS = [18, 30, 22, 14, 16];

function Records() {
  return (
    <div aria-hidden="true">
      <div className="space-y-2.5 sm:space-y-3">
        {Array.from({ length: 6 }, (_, r) => (
          <div key={r} className="flex gap-2.5 sm:gap-3">
            {FIELDS.map((w, f) => (
              <span key={f} className={`h-6 rounded-md sm:h-7 ${GAPS[r]?.includes(f) ? "border border-dashed border-[#8fb0ff]" : f ? "bg-gunmetal" : "bg-volt"}`} style={{ width: `${w}%` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-silver">
        <span className="flex items-center gap-2.5">
          <span className="size-3.5 rounded bg-gunmetal" /> Filled in
        </span>
        <span className="flex items-center gap-2.5">
          <span className="size-3.5 rounded border border-dashed border-[#8fb0ff]" /> Missing
        </span>
      </div>
    </div>
  );
}

const sides = [
  { pick: "Everyone does it", verdict: "Buy it", why: "Someone already sells a good one." },
  { pick: "Only we do it", verdict: "Build it", why: "It’s part of what makes you different." },
];

function Balance() {
  const [build, setBuild] = useState(0);
  const tilt = build ? 9 : -9;
  const ease = "transition-transform duration-1000 ease-out-expo motion-reduce:transition-none";
  return (
    <div>
      <svg viewBox="0 0 400 168" className="w-full overflow-visible" aria-hidden="true">
        <path d="M200 52 176 160h48Z" className="fill-void" />
        <g className={ease} style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "200px 52px" }}>
          <path d="M60 52h280" className="stroke-void" strokeWidth="7" strokeLinecap="round" />
          {["Buy", "Build"].map((label, i) => (
            <g key={label} className={ease} style={{ transform: `rotate(${-tilt}deg)`, transformOrigin: `${i ? 340 : 60}px 52px` }}>
              <path d={`M${i ? 340 : 60} 52v26`} className="stroke-void" strokeWidth="3" />
              <rect x={i ? 292 : 12} y="78" width="96" height="44" rx="22" className={`transition-colors duration-500 ${i === build ? "fill-volt" : "fill-void/25"}`} />
              <text x={i ? 340 : 60} y="106.5" textAnchor="middle" className={`text-[19px] font-semibold ${i === build ? "fill-white" : "fill-void"}`}>
                {label}
              </text>
            </g>
          ))}
        </g>
        <circle cx="200" cy="52" r="10" className="fill-volt" />
      </svg>
      <div role="group" aria-label="How common is the job?" className="mt-7 grid grid-cols-2 gap-1 rounded-full bg-void/12 p-1">
        {sides.map((s, i) => (
          <button key={s.pick} type="button" aria-pressed={i === build} onClick={() => setBuild(i)} className={`min-h-11 rounded-full px-2 text-[0.95rem] font-medium leading-tight transition-colors duration-500 sm:text-base ${i === build ? "bg-void text-frost" : "hover:bg-void/10"}`}>
            {s.pick}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 text-lg leading-snug">
        <strong className="font-semibold">{sides[build].verdict}.</strong> {sides[build].why}
      </p>
    </div>
  );
}

function Rules() {
  return (
    <ul>
      {["Privacy law", "Your industry’s rules", "Your own contracts"].map((t) => (
        <li key={t} className="flex items-center gap-3.5 border-b border-gunmetal py-3.5 font-medium first:pt-0 last:border-0 lg:text-lg">
          <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="12" className="fill-volt" />
            <path d="m7 12.5 3.5 3.5L17 9" fill="none" stroke="#fff" strokeWidth="2.2" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}

function Owner() {
  return (
    <div className="flex items-center gap-3.5 pl-2 lg:gap-2 2xl:gap-4">
      <span className="grid size-24 shrink-0 place-items-center rounded-full bg-volt p-2 text-center text-[0.95rem] font-semibold leading-tight text-white ring-8 ring-volt/15 lg:size-[5.25rem] lg:text-sm 2xl:size-28 2xl:text-base">
        One named owner
      </span>
      <svg viewBox="0 0 60 100" className="ml-2 h-24 w-7 shrink-0 2xl:w-14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50C35 50 25 20 60 20M0 50c35 0 25 30 60 30" fill="none" className="stroke-steel" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="space-y-3 font-medium leading-tight">
        {["A stand-in", "Us, if you like"].map((t) => (
          <li key={t} className="whitespace-nowrap rounded-full border border-gunmetal px-4 py-2.5 lg:px-3 lg:text-[0.95rem] 2xl:px-5 2xl:text-base">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Goal() {
  return (
    <figure>
      <svg viewBox="0 0 320 112" className="w-full overflow-visible" role="img" aria-label="Example chart: time spent falls until it passes the target set at the start">
        <path d="M0 78h320" className="stroke-steel" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d="M4 14c50 4 74 8 112 26s66 46 112 52 60 5 84 5" fill="none" className="stroke-volt" strokeWidth="4" strokeLinecap="round" />
        <circle cx="4" cy="14" r="6" className="fill-frost" />
        <circle cx="312" cy="97" r="7" className="fill-volt" />
        <text x="0" y="99" className="fill-frost text-[14px] font-semibold">
          Target, set on day one
        </text>
      </svg>
      <figcaption className="mt-3 text-sm text-steel">Hours spent on the job. An example.</figcaption>
    </figure>
  );
}

const cards = [
  { q: "Is our data good enough?", a: "We open a sample of real records and count what’s missing, doubled or out of date.", art: Records, look: "blue lg:col-span-7" },
  { q: "Should we build it or buy it?", a: "", art: Balance, look: "brushed text-void [--color-silver:#c6ccd5] [--color-void:#050608] [--color-frost:#f1f4f8] lg:col-span-5" },
  { q: "Which rules apply to us?", a: "We list them before anything is designed, while changes are still cheap.", art: Rules, look: "bg-white lg:col-span-4" },
  { q: "Who looks after it once it’s live?", a: "A person, not a department. We agree who before launch.", art: Owner, look: "bg-white lg:col-span-4" },
  { q: "How will we know it worked?", a: "You choose the number that matters. We measure it before and after.", art: Goal, look: "bg-white lg:col-span-4" },
];

/** The five things a client should know before spending anything, and how each gets answered. */
export function FirstQuestions() {
  return (
    <div className="gutter">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-[6vw]">
        <SplitReveal className="display max-w-[14ch] text-[clamp(2.3rem,4.6vw,5.4rem)]">Questions we’ll answer together</SplitReveal>
        <p className="max-w-md text-lg text-silver lg:justify-self-end lg:self-end lg:text-xl">Five things worth knowing before you spend anything. Here’s how we get to each answer.</p>
      </div>
      <Reveal as="ul" className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
        {cards.map(({ q, a, art: Art, look }) => (
          <li key={q} className={`flex min-w-0 flex-col justify-between gap-10 rounded-2xl p-6 sm:p-8 lg:gap-14 lg:p-[clamp(1.75rem,2.4vw,2.75rem)] ${look}`}>
            <div>
              <h3 className={`display !leading-[1.04] ${look.includes("span-4") ? "max-w-[13ch] text-[clamp(1.6rem,2.05vw,2.4rem)]" : "max-w-[15ch] text-[clamp(1.75rem,2.9vw,3.4rem)]"}`}>{q}</h3>
              {a && <p className="mt-4 max-w-md text-lg leading-snug text-silver">{a}</p>}
            </div>
            <Art />
          </li>
        ))}
      </Reveal>
    </div>
  );
}
