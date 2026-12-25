"use client";

import { useState } from "react";

const clauses = [
  { n: "4.1", text: "The Client shall pay each invoice within fourteen (14) days of its date.", flag: "Differs from your standard", note: "Your template says thirty days. The last three agreements with this client kept to thirty." },
  { n: "7.2", text: "The Consultant’s total liability under this Agreement shall be unlimited.", flag: "Needs a partner", note: "Your firm’s policy requires a cap on liability. This can’t be accepted without a partner’s approval." },
  { n: "9.3", text: "This Agreement renews for successive terms of twelve months unless ended in writing.", flag: "Worth a date in the diary", note: "Automatic renewal with ninety days’ notice. A reminder has been drafted for the matter’s calendar." },
  { n: "12.1", text: "Each party shall keep confidential all information received from the other.", flag: "Matches your standard", note: "Same wording as your template, clause 11.1. Nothing to do." },
];

/** A contract page that explains its own small print. */
export function ContractReader() {
  const [active, setActive] = useState(0);
  const clause = clauses[active];
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw]">
      <div className="rounded-lg bg-frost p-6 text-void shadow-[0_60px_120px_-50px_rgb(47_107_255/0.7)] sm:p-12 lg:-rotate-1 lg:p-16">
        <p className="text-sm text-[#59616e]">Sample agreement, page 6 of 14</p>
        <div className="mt-8 flex flex-col gap-3">
          {clauses.map((c, i) => (
            <button
              key={c.n}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`grid grid-cols-[2.6rem_1fr] rounded-md p-3 text-left text-lg leading-relaxed transition-colors duration-500 lg:grid-cols-[4rem_1fr] lg:p-5 lg:text-xl ${i === active ? "bg-volt text-white" : "hover:bg-silver/60"}`}
            >
              <span className="tabular-nums">{c.n}</span>
              <span>{c.text}</span>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="lg:self-center">
        <p className="text-lg text-steel">Clause {clause.n}</p>
        <p className="display type-xl mt-2 lg:!text-[4vw]">{clause.flag}</p>
        <p className="mt-6 min-h-28 max-w-md text-lg text-silver">{clause.note}</p>
      </div>
    </div>
  );
}
