"use client";

import { useState } from "react";

type Step = { label: string; at: number; long: number; after?: number };
/** Positions are a drawing of the idea, not a measurement. */
const steps: Step[] = [
  { label: "Email arrives", at: 0, long: 4, after: 0 },
  { label: "Someone notices it", at: 13, long: 7 },
  { label: "Details typed into the order system", at: 27, long: 16, after: 5 },
  { label: "Stock checked by phone", at: 48, long: 10, after: 10 },
  { label: "Manager signs it off", at: 66, long: 9, after: 15 },
  { label: "Confirmation written and sent", at: 86, long: 12, after: 21 },
];

/** One order drawn twice. Flip the switch and the waiting disappears. */
export function BeforeAfter() {
  const [auto, setAuto] = useState(false);
  return (
    <div>
      <div role="group" aria-label="Compare the two ways of working" className="relative inline-grid grid-cols-2 rounded-full bg-gunmetal p-1.5 text-lg">
        <span aria-hidden="true" className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full transition-[translate,background-color] duration-700 ease-out-expo ${auto ? "translate-x-full bg-volt" : "bg-frost"}`} />
        {["By hand", "Automated"].map((name, i) => (
          <button key={name} type="button" aria-pressed={auto === !!i} onClick={() => setAuto(!!i)} className={`relative rounded-full px-6 py-3 transition-colors duration-500 ${auto === !!i ? (i ? "text-white" : "text-void") : "text-silver hover:text-frost"}`}>
            {name}
          </button>
        ))}
      </div>
      <ol className="mt-12 grid gap-2 lg:mt-16">
        {steps.map((s, i) => {
          const gone = auto && s.after === undefined;
          const left = auto ? (s.after ?? 5) : s.at;
          return (
            <li key={s.label} className={`relative h-[4.6rem] border-b border-gunmetal transition-opacity duration-700 lg:h-20 ${gone ? "opacity-35" : ""}`}>
              <span className="absolute left-0 top-1.5 text-silver lg:text-lg">
                {s.label}
                {gone && <span className="text-steel"> (no longer needed)</span>}
              </span>
              <span
                aria-hidden="true"
                className={`absolute bottom-3 h-3 rounded-full transition-[left,width,background-color] duration-1000 ease-out-expo motion-reduce:transition-none ${auto ? "bg-volt" : "bg-silver"}`}
                style={{ left: `${left}%`, width: gone ? "0%" : auto ? "4%" : `${s.long}%`, transitionDelay: `${i * 60}ms` }}
              />
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="mt-6 max-w-2xl text-lg text-silver">
        {auto
          ? "The same order, with no queue between steps. The manager still signs off, but from one tidy message with the facts attached."
          : "Most of the time in a process isn’t work. It’s the gap between one person finishing and the next one noticing."}
      </p>
      <p className="mt-2 text-sm text-steel">An illustration of the idea. Lengths aren’t measured times.</p>
    </div>
  );
}
