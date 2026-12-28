"use client";

import { useState } from "react";

/** x is effort, y is value, both 0 to 100. `flip` puts the name left of its marker. A worked example, not client data. */
const ideas = [
  { name: "Answer order questions", x: 27, y: 85, verdict: "Do first", why: "High volume and the answers are in one system. Start with the three most common questions.", icon: "M4 5h16v11H11l-5 4v-4H4Z" },
  { name: "Sort the shared inbox", x: 14, y: 72, verdict: "Do first", why: "Everyone feels the pain, the categories already exist and a wrong label costs nothing to fix.", icon: "M4 13 7 5h10l3 8v6H4ZM4 13h5l1.5 3h3l1.5-3h5" },
  { name: "Match supplier invoices", x: 45, y: 58, flip: true, verdict: "Do second", why: "Clear rules and a clear saving. It needs access to the finance system, which takes a little longer to agree.", icon: "M6 3h12v18l-3-2-3 2-3-2-3 2ZM9 8h6M9 12h6" },
  { name: "Forecast demand", x: 70, y: 80, verdict: "Plan for it", why: "Valuable, but the sales history needs cleaning first. Do the cleaning now, the model later.", icon: "M4 18 10 11l4 4 6-9M15 6h5v5" },
  { name: "Write performance reviews", x: 28, y: 25, verdict: "Leave alone", why: "Easy to build and a bad idea. People deserve a review from someone who knows them.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5" },
  { name: "A voice for the lobby screen", x: 64, y: 14, verdict: "Leave alone", why: "It would demo beautifully and nobody would use it twice.", icon: "M4 9.5v5h4l5 4v-13l-5 4ZM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" },
];

/** The plot in three areas. Edges are percentages of the plot. */
const areas = [
  { name: "Start here", box: "left-0 top-0 h-[54%] w-[calc(58%-0.5rem)] bg-[#101d47]", text: "text-[#a9c0ff]" },
  { name: "Plan for it", box: "right-0 top-0 h-[54%] w-[42%] bg-gunmetal/75", text: "text-silver" },
  { name: "Leave alone", box: "inset-x-0 bottom-0 h-[calc(46%-0.5rem)] bg-gunmetal/35", text: "text-steel" },
];

const level = (n: number) => (n > 66 ? "High" : n > 33 ? "Medium" : "Low");
const glide = "transition-[left,bottom,width,height] duration-700 ease-out-expo motion-reduce:transition-none";

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Axis({ children, className, up }: { children: string; className: string; up?: boolean }) {
  return (
    <p aria-hidden="true" className={`flex items-center gap-3 text-sm text-steel sm:text-base ${className}`}>
      {children}
      <span className={`grow bg-steel/50 ${up ? "w-px" : "h-px"}`} />
      <Icon d={up ? "m5 9 7 7 7-7" : "m9 5 7 7-7 7"} className={`size-4 ${up ? "-mt-[1.1rem]" : "-ml-[1.1rem]"}`} />
    </p>
  );
}

/** A plotted shortlist. Choosing an idea traces it back to both axes and explains the verdict. */
export function OpportunityMap() {
  const [active, setActive] = useState(0);
  const idea = ideas[active];
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-5">
      <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-2xl bg-graphite p-4 sm:p-6 lg:gap-x-4 lg:p-8">
        <Axis className="rotate-180 [writing-mode:vertical-rl]" up>
          More value
        </Axis>
        <div className="relative h-[25rem] lg:h-[clamp(29rem,36vw,40rem)]">
          {areas.map((a) => (
            <div key={a.name} className={`absolute rounded-xl ${a.box}`}>
              <p className={`absolute left-0 top-0 m-3.5 text-sm font-medium sm:m-5 sm:text-lg ${a.text}`}>{a.name}</p>
            </div>
          ))}
          <span aria-hidden="true" className={`absolute left-0 border-t border-dashed border-[#8fb0ff] ${glide}`} style={{ bottom: `${idea.y}%`, width: `${idea.x}%` }} />
          <span aria-hidden="true" className={`absolute bottom-0 border-l border-dashed border-[#8fb0ff] ${glide}`} style={{ left: `${idea.x}%`, height: `${idea.y}%` }} />
          {ideas.map((d, i) => {
            const on = i === active;
            return (
              <button
                key={d.name}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={`absolute flex h-11 min-w-11 translate-y-1/2 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-500 min-[1440px]:h-12 ${d.flip ? "translate-x-[1.375rem] min-[1440px]:translate-x-6 min-[1440px]:flex-row-reverse" : "-translate-x-[1.375rem] min-[1440px]:-translate-x-6"} ${on ? "z-10 bg-volt text-white shadow-[0_0_0_7px_rgb(47_107_255/0.22)]" : "bg-frost text-void hover:bg-white"}`}
                style={{ [d.flip ? "right" : "left"]: `${d.flip ? 100 - d.x : d.x}%`, bottom: `${d.y}%` }}
              >
                <span className="grid size-11 shrink-0 place-items-center min-[1440px]:size-12">
                  <Icon d={d.icon} className="size-5 min-[1440px]:size-[1.375rem]" />
                </span>
                <span className={`whitespace-nowrap font-medium max-[1439px]:sr-only ${d.flip ? "pl-5" : "pr-5"}`}>{d.name}</span>
              </button>
            );
          })}
        </div>
        <Axis className="col-start-2">More effort</Axis>
      </div>
      <div aria-live="polite" className="blue flex flex-col justify-between gap-10 rounded-2xl p-6 sm:p-8 lg:p-[clamp(1.75rem,2.4vw,2.75rem)]">
        <div key={active}>
          <p className="fade-in flex items-center gap-3 text-lg font-medium leading-tight">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-volt">
              <Icon d={idea.icon} className="size-5" />
            </span>
            {idea.name}
          </p>
          <p className="display mt-8 text-[clamp(2.4rem,3.7vw,4.4rem)] lg:mt-12">
            <span className="rise">
              <span>{idea.verdict}</span>
            </span>
          </p>
          <p className="fade-in mt-5 min-h-[7.5rem] text-lg leading-relaxed text-silver sm:min-h-24 lg:min-h-44 xl:min-h-32">{idea.why}</p>
        </div>
        <div>
          <dl className="space-y-6">
            {(["Value", "Effort"] as const).map((k) => {
              const n = k === "Value" ? idea.y : idea.x;
              return (
                <div key={k}>
                  <div className="flex justify-between text-lg">
                    <dt className="text-steel">{k}</dt>
                    <dd className="font-semibold">{level(n)}</dd>
                  </div>
                  <span aria-hidden="true" className="mt-2.5 block h-1.5 rounded-full bg-gunmetal">
                    <span className={`block h-full rounded-full ${k === "Value" ? "bg-volt" : "bg-silver"} ${glide}`} style={{ width: `${n}%` }} />
                  </span>
                </div>
              );
            })}
          </dl>
          <p className="mt-8 text-sm text-steel">A worked example, not a client’s results.</p>
        </div>
      </div>
    </div>
  );
}
