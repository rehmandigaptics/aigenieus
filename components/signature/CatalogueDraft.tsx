"use client";

import { useState, type ReactNode } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

function Jumper() {
  const ribs = (from: number, to: number, y: number, h: number) => Array.from({ length: Math.floor((to - from) / 7) + 1 }, (_, i) => `M${from + i * 7} ${y}v${h}`).join("");
  return (
    <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-[22rem] 2xl:max-w-[30rem]" aria-hidden="true">
      <defs>
        <linearGradient id="knit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#d3c8b4" />
        </linearGradient>
      </defs>
      <g stroke="#a89c86" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M118 34C88 42 70 54 60 82L22 232c-2 9 2 14 10 16l22 6c8 2 13-1 15-9l27-88z" fill="#ddd3c0" />
        <path d="M202 34c30 8 48 20 58 48l38 150c2 9-2 14-10 16l-22 6c-8 2-13-1-15-9l-27-88z" fill="#cfc4af" />
        <path d="M118 34c12 22 72 22 84 0l22 12c6 30 6 60 5 90l2 130c0 8-4 12-12 12H101c-8 0-12-4-12-12l2-130c-1-30-1-60 5-90z" fill="url(#knit)" />
        <path d="M118 34c12 22 72 22 84 0l-9-9c-14 15-52 15-66 0z" fill="#c4b8a1" />
      </g>
      <path d={ribs(97, 223, 255, 19)} stroke="#a89c86" strokeWidth="1.4" opacity="0.6" />
      <path d="M90 251h140M24 226l47 13M296 226l-47 13" stroke="#a89c86" strokeWidth="1.4" fill="none" opacity="0.7" />
      {[92, 124, 156, 188, 220].map((y) => (
        <path key={y} d={`M104 ${y}l8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7`} stroke="#a89c86" strokeWidth="1.4" fill="none" opacity="0.4" />
      ))}
    </svg>
  );
}

const supplier = ["100% wool", "Cream", "Sizes S to L"];

const drafts: { name: string; wide?: boolean; body: ReactNode }[] = [
  { name: "Titles", wide: true, body: <p className="text-xl font-semibold leading-tight 2xl:text-2xl">Cream wool jumper with a crew neck</p> },
  { name: "Descriptions", wide: true, body: <p className="leading-snug 2xl:text-lg">A soft, warm layer for cold mornings. Ribbed at the cuffs and hem, so it keeps its shape.</p> },
  {
    name: "Size guides",
    body: (
      <ul className="space-y-2">
        {[["S", 52, "70%"], ["M", 55, "82%"], ["L", 58, "94%"]].map(([size, cm, width]) => (
          <li key={size} className="flex items-center gap-3">
            <span className="w-4 font-semibold">{size}</span>
            <span className="h-2 flex-1 rounded-full bg-gunmetal">
              <span className="block h-full rounded-full bg-volt" style={{ width }} />
            </span>
            <span className="text-silver">{cm} cm</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "Translations",
    body: (
      <ul className="space-y-1.5 leading-snug">
        {[["fr", "Pull en laine"], ["de", "Wollpullover"], ["es", "Jersey de lana"]].map(([lang, text]) => (
          <li key={lang} className="flex gap-3">
            <span className="w-6 uppercase text-steel">{lang}</span>
            <span lang={lang}>{text}</span>
          </li>
        ))}
      </ul>
    ),
  },
  { name: "Alt text", body: <p className="leading-snug">“Cream jumper laid flat, with a round neck and long sleeves.”</p> },
  {
    name: "Search terms",
    body: (
      <ul className="flex flex-wrap gap-1.5">
        {["wool jumper", "cream knit", "warm sweater"].map((t) => (
          <li key={t} className="rounded-full bg-gunmetal px-3 py-1">
            {t}
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "Comparisons",
    body: (
      <div>
        <p className="leading-snug">Warmer than our cotton one</p>
        <div aria-hidden="true" className="mt-3 space-y-2">
          {[["Wool", 4], ["Cotton", 2]].map(([name, warmth]) => (
            <div key={name} className="flex items-center gap-1.5">
              <span className="w-16 text-silver">{name}</span>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`size-3 rounded-full ${i < Number(warmth) ? "bg-volt" : "bg-gunmetal"}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Care notes",
    body: (
      <div>
        <div aria-hidden="true" className="flex gap-4">
          {["M3 9l3 17h20l3-17M3 9c4 4 6 4 9 0 3 4 5 4 8 0 3 4 5 4 9 0", "M4 5h24v22H4zM16 9a7 7 0 1 0 0 14 7 7 0 0 0 0-14M2 3l28 26M30 3 2 29", "M4 5h24v22H4zM9 16h14"].map((d, i) => (
            <svg key={d} viewBox="0 0 32 32" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
              <path d={d} />
              {i === 0 && (
                <text x="16" y="23" textAnchor="middle" fill="currentColor" stroke="none" className="text-[9px] font-semibold">
                  30
                </text>
              )}
            </svg>
          ))}
        </div>
        <p className="mt-3 leading-snug">Wash cool and dry flat. No tumble dryer.</p>
      </div>
    ),
  },
];

/** One product, eight drafts, and a person who has the last word. */
export function CatalogueDraft() {
  const [approved, setApproved] = useState(false);
  return (
    <section className="gutter py-24 lg:py-36">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
        <SplitReveal className="display max-w-[16ch] text-[clamp(2.1rem,4vw,4.8rem)]">A catalogue that writes itself, then waits for you</SplitReveal>
        <p className="max-w-lg text-pretty text-lg text-silver lg:self-end lg:text-xl">Drafted from supplier data and your own photographs. Your team approves by the batch and corrects by exception.</p>
      </div>

      <Reveal className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12">
        <div className="blue flex flex-col gap-8 rounded-2xl p-6 sm:p-8 lg:col-span-4">
          <h3 className="text-lg font-semibold xl:text-xl">Your photo, your supplier’s data</h3>
          <div className="my-auto">
            <Jumper />
          </div>
          <ul className="flex flex-wrap gap-2">
            {supplier.map((s) => (
              <li key={s} className="rounded-full bg-white/10 px-4 py-1.5">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-8">
          <ul className="grid flex-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
            {drafts.map((d) => (
              <li key={d.name} className={`flex flex-col gap-5 rounded-2xl bg-graphite p-6 2xl:p-7 ${d.wide ? "xl:col-span-3" : "xl:col-span-2"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-silver">{d.name}</h3>
                  <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-500 ${approved ? "bg-volt text-white" : "border border-dashed border-steel text-transparent"}`}>
                    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                </div>
                <div className="my-auto">{d.body}</div>
              </li>
            ))}
          </ul>
          <div className="day flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:px-7">
            <p aria-live="polite" className="text-lg font-semibold">
              {approved ? "Approved, and ready to publish" : "Eight drafts, waiting for you"}
              <span className="block text-base font-normal text-steel">An example product</span>
            </p>
            <button type="button" onClick={() => setApproved(!approved)} className={`min-h-12 rounded-full px-7 font-medium transition-colors duration-300 ${approved ? "bg-graphite text-frost hover:bg-gunmetal" : "bg-[#0b1430] text-white hover:bg-volt"}`}>
              {approved ? "Undo" : "Approve all eight"}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
