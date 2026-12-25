"use client";

import { useState } from "react";

/** x is effort, y is value, both 0 to 100. A worked example, not client data. */
const ideas = [
  { name: "Sort the shared inbox", x: 16, y: 72, verdict: "Do first", why: "Everyone feels the pain, the categories already exist and a wrong label costs nothing to fix." },
  { name: "Answer order questions", x: 34, y: 88, verdict: "Do first", why: "High volume and the answers are in one system. Start with the three most common questions." },
  { name: "Forecast demand", x: 78, y: 82, verdict: "Plan for it", why: "Valuable, but the sales history needs cleaning first. Do the cleaning now, the model later." },
  { name: "Match supplier invoices", x: 48, y: 66, verdict: "Do second", why: "Clear rules and a clear saving. It needs access to the finance system, which takes a little longer to agree." },
  { name: "Write performance reviews", x: 30, y: 20, verdict: "Leave alone", why: "Easy to build and a bad idea. People deserve a review from someone who knows them." },
  { name: "A voice for the lobby screen", x: 70, y: 14, verdict: "Leave alone", why: "It would demo beautifully and nobody would use it twice." },
];

/** A plotted shortlist. Each point explains its own position. */
export function OpportunityMap() {
  const [active, setActive] = useState(1);
  const idea = ideas[active];
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[4vw]">
      <div>
        <div className="relative aspect-[4/5] border-b-2 border-l-2 border-steel sm:aspect-[16/11]">
          <span aria-hidden="true" className="absolute left-0 top-0 h-[62%] w-[58%] rounded-br-[3rem] bg-volt/12" />
          <span aria-hidden="true" className="absolute left-5 top-4 text-steel">
            More value
          </span>
          {ideas.map((d, i) => (
            <button
              key={d.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group absolute flex size-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full"
              style={{ left: `${d.x}%`, bottom: `${d.y}%` }}
            >
              <span aria-hidden="true" className={`rounded-full transition-[width,height,background-color] duration-500 ease-out-expo ${i === active ? "size-9 bg-volt" : "size-5 bg-steel group-hover:size-7 group-hover:bg-frost"}`} />
              <span className={`absolute top-full whitespace-nowrap text-sm transition-colors sm:text-base ${i === active ? "text-frost" : "text-steel max-sm:sr-only"} ${d.x < 24 ? "left-2" : d.x > 68 ? "right-2" : ""}`}>{d.name}</span>
            </button>
          ))}
        </div>
        <p aria-hidden="true" className="mt-3 text-right text-steel">
          More effort
        </p>
      </div>
      <div aria-live="polite" className="lg:self-end lg:pb-10">
        <p className="text-lg text-silver">{idea.name}</p>
        <p className="display type-xl mt-2 lg:!text-[4.4vw]">{idea.verdict}</p>
        <p className="mt-5 min-h-32 text-lg text-silver">{idea.why}</p>
        <p className="text-sm text-steel">A worked example, not a client’s results.</p>
      </div>
    </div>
  );
}
