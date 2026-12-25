"use client";

import { useState } from "react";

const events = [
  { at: "09:14:02", what: "Message received", why: "“The lamp arrived with a cracked shade.” One photo attached." },
  { at: "09:14:05", what: "Order found", why: "Matched by email address. Delivered yesterday." },
  { at: "09:14:09", what: "Photo examined", why: "Visible crack in the shade. The packaging looks intact." },
  { at: "09:14:11", what: "Policy checked", why: "Damaged items: replace or refund within thirty days." },
  { at: "09:14:12", what: "Limit reached", why: "The replacement costs more than this agent may approve. It stopped here." },
  { at: "09:21:40", what: "Approved by a person", why: "Approved with a note: “Send the sturdier box.”" },
  { at: "09:21:44", what: "Customer told", why: "Replacement booked and the delivery day confirmed." },
];

/** Drag through a finished run, moment by moment. */
export function RunReplay() {
  const [at, setAt] = useState(4);
  const now = events[at];
  return (
    <div className="rounded-2xl bg-linear-to-b from-silver via-steel/60 to-gunmetal p-px">
      <div className="rounded-[calc(1rem-1px)] bg-graphite p-6 sm:p-10 lg:p-14">
        <div className="flex justify-between gap-4 text-steel">
          <span>Damaged delivery, replay</span>
          <span className="text-sm">Sample data</span>
        </div>
        <div aria-live="polite" className="mt-8 min-h-64 lg:mt-12 lg:min-h-72">
          <p className="display tabular-nums text-[clamp(2.6rem,9.5vw,10rem)] text-[#59616e]">{now.at}</p>
          <p className="display type-lg mt-4">{now.what}</p>
          <p className="mt-3 max-w-xl text-lg text-silver">{now.why}</p>
        </div>
        <label htmlFor="replay" className="sr-only">
          Move through the run
        </label>
        <input id="replay" type="range" min={0} max={events.length - 1} step={1} value={at} aria-valuetext={`${now.at}, ${now.what}`} onChange={(e) => setAt(Number(e.target.value))} className="range mt-8 w-full" style={{ "--fill": `${(at / (events.length - 1)) * 100}%` } as React.CSSProperties} />
        <div aria-hidden="true" className="mt-1 hidden justify-between text-sm text-steel lg:flex">
          {events.map((e, i) => (
            <span key={e.at} className={`transition-colors ${i <= at ? "text-silver" : ""}`}>
              {e.what}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
