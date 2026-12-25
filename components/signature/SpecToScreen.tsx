"use client";

import { useState } from "react";

const lines = [
  { id: "photo", say: "An engineer photographs the fault on site.", part: "Photo with the worn seal outlined" },
  { id: "match", say: "The system compares it with past repairs.", part: "Three similar cases" },
  { id: "part", say: "It suggests the likely part and checks stock.", part: "Seal kit B, in the van" },
  { id: "sure", say: "It says how sure it is, and why.", part: "Confidence, with a reason" },
  { id: "person", say: "The engineer decides.", part: "Use this part, or choose another" },
];

/** Hover a sentence from the brief and see the piece of software it became. */
export function SpecToScreen() {
  const [on, setOn] = useState("photo");
  const glow = (id: string) => `rounded-lg transition-[outline-color,background-color,opacity] duration-500 outline-2 outline-offset-4 ${on === id ? "outline-volt" : "outline-transparent opacity-55"}`;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[7vw]">
      <ol>
        {lines.map((l) => (
          <li key={l.id}>
            <button type="button" aria-pressed={on === l.id} onClick={() => setOn(l.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(l.id)} className={`w-full py-3 text-left text-[clamp(1.4rem,2.9vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.035em] transition-colors duration-500 lg:py-4 ${on === l.id ? "text-frost" : "text-[#5b6370] hover:text-steel"}`}>
              {l.say}
              <span className="sr-only"> Becomes: {l.part}</span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="mx-auto w-full max-w-[23rem] rounded-[2.4rem] bg-linear-to-b from-silver via-steel/60 to-gunmetal p-px">
        <div className="flex flex-col gap-5 rounded-[calc(2.4rem-1px)] bg-graphite p-6">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">Pump 4, leaking</span>
            <span className="text-steel">Concept</span>
          </div>
          <div className={`relative h-44 overflow-hidden bg-[radial-gradient(circle_at_60%_45%,#59616e,#1d2027_45%,#0b0d10)] ${glow("photo")}`}>
            <svg viewBox="0 0 320 176" className="absolute inset-0 size-full">
              <circle cx="192" cy="80" r="52" fill="none" stroke="#8c95a3" strokeWidth="12" />
              <circle cx="192" cy="80" r="26" fill="#0e1014" stroke="#c6ccd5" strokeWidth="5" />
              <path d="M0 80h138M246 80h74" stroke="#8c95a3" strokeWidth="26" />
              <path d="M222 116c8 14 4 26 12 42" stroke="#2f6bff" strokeWidth="5" fill="none" strokeLinecap="round" />
              <rect x="196" y="96" width="60" height="68" rx="6" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="7 6" />
            </svg>
          </div>
          <div className={`flex gap-2 ${glow("match")}`}>
            {["Mar", "Aug", "Oct"].map((m) => (
              <span key={m} className="grow rounded-md bg-gunmetal px-3 py-2 text-sm text-silver">
                {m}, same leak
              </span>
            ))}
          </div>
          <div className={`flex items-center justify-between bg-gunmetal px-4 py-3 ${glow("part")}`}>
            <span className="font-semibold">Seal kit B</span>
            <span className="text-sm text-silver">In your van</span>
          </div>
          <div className={glow("sure")}>
            <span className="flex justify-between text-sm">
              <span>Fairly sure</span>
              <span className="text-steel">The corner of the photo is dark</span>
            </span>
            <span className="mt-2 block h-1.5 rounded-full bg-gunmetal">
              <span className="block h-full w-[72%] rounded-full bg-volt" />
            </span>
          </div>
          <div className={`grid grid-cols-2 gap-2 text-center ${glow("person")}`}>
            <span className="rounded-full bg-volt py-3 text-white">Use this part</span>
            <span className="rounded-full border border-steel/50 py-3">Choose another</span>
          </div>
        </div>
      </div>
    </div>
  );
}
