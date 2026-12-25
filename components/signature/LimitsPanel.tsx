"use client";

import { useState } from "react";

const switches = [
  { id: "send", label: "Send replies without review", on: "Replies go straight out.", off: "Every reply waits for a person." },
  { id: "bank", label: "Change bank details", on: "Allowed. We’d advise against this one.", off: "Never. It always goes to a person." },
  { id: "night", label: "Work outside office hours", on: "It works around the clock.", off: "It queues work until the morning." },
];

/** Working controls for what an agent may do. The sentence beneath rewrites itself. */
export function LimitsPanel() {
  const [limit, setLimit] = useState(80);
  const [on, setOn] = useState<Record<string, boolean>>({ send: true, bank: false, night: true });
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-[6vw]">
      <div>
        <label htmlFor="limit" className="flex items-baseline justify-between gap-4 text-lg">
          Refund limit
          <span className="display type-lg tabular-nums">{limit}</span>
        </label>
        <input id="limit" type="range" min={0} max={200} step={10} value={limit} onChange={(e) => setLimit(Number(e.target.value))} className="range mt-3 w-full" style={{ "--fill": `${limit / 2}%` } as React.CSSProperties} />
        <div className="mt-8">
          {switches.map((s) => (
            <button key={s.id} type="button" role="switch" aria-checked={on[s.id]} onClick={() => setOn((v) => ({ ...v, [s.id]: !v[s.id] }))} className="flex w-full items-center justify-between gap-6 border-t border-gunmetal py-5 text-left text-lg">
              {s.label}
              <span aria-hidden="true" className={`flex h-9 w-16 shrink-0 rounded-full p-1 transition-colors duration-500 ${on[s.id] ? "bg-volt" : "bg-gunmetal"}`}>
                <span className={`size-7 rounded-full bg-frost transition-transform duration-500 ease-out-expo ${on[s.id] ? "translate-x-7" : ""}`} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col gap-3 self-center text-[clamp(1.4rem,2.5vw,2.8rem)] font-medium leading-[1.15] tracking-[-0.03em]">
        <p>{limit ? `It can refund up to ${limit} by itself. Above that, it asks.` : "It can’t refund anything by itself."}</p>
        {switches.map((s) => (
          <p key={s.id} className={on[s.id] ? "" : "text-steel"}>
            {on[s.id] ? s.on : s.off}
          </p>
        ))}
      </div>
    </div>
  );
}
