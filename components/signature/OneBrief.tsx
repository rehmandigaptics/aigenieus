"use client";

import { useId, useRef, useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

const facts = ["Harbour jacket", "Recycled shell, taped seams", "Packs into its own pocket", "Navy or slate", "In shops from 4 March"];
const outputs = [
  { name: "Product page", kind: "Web", title: "The Harbour jacket", lines: ["Made for the walk that turns wet halfway. The shell is recycled, the seams are taped and the whole thing folds into its own pocket when the sun returns.", "Choose navy or slate."], uses: [0, 1, 2, 3] },
  { name: "Launch email", kind: "Email", title: "Subject: Rain, sorted", lines: ["Hello,", "The Harbour jacket arrives in shops on 4 March. It keeps the weather out, then disappears into its own pocket.", "Come and try one on."], uses: [0, 2, 4] },
  { name: "Shop briefing", kind: "Internal", title: "What to tell customers", lines: ["Lead with the taped seams. Customers will ask if it’s truly waterproof, so show them the inside.", "Demonstrate the packing pocket.", "Not on sale before 4 March, please."], uses: [1, 2, 4] },
  { name: "Image caption", kind: "Social", title: "Caption", lines: ["Forecast: changeable. Pocket: ready. The Harbour jacket, in navy and slate from 4 March."], uses: [0, 2, 3, 4] },
];

function Draft({ index }: { index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const out = outputs[index];
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-type]", { type: "words" });
        gsap.from(split.words, { opacity: 0, duration: 0.05, stagger: 0.028, scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
        return () => split.revert();
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="min-h-[21rem] lg:min-h-[24rem]">
      <p className="text-steel">{out.kind}</p>
      <h3 data-type className="mt-4 text-2xl font-semibold tracking-tight lg:text-4xl">
        {out.title}
      </h3>
      {out.lines.map((line) => (
        <p key={line} data-type className="mt-5 max-w-[46ch] text-lg leading-relaxed text-silver lg:text-xl">
          {line}
        </p>
      ))}
    </div>
  );
}

/** Five facts on the left become four finished formats on the right. */
export function OneBrief() {
  const id = useId();
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
      <div>
        <h3 className="text-lg text-steel">The facts</h3>
        <ul className="mt-4">
          {facts.map((fact, i) => {
            const used = outputs[active].uses.includes(i);
            return (
              <li key={fact} className={`relative border-b border-gunmetal py-4 text-lg transition-[color,padding] duration-700 ease-out-expo ${used ? "pl-6 text-frost" : "text-steel"}`}>
                <span aria-hidden="true" className={`absolute inset-y-4 left-0 w-1 origin-top rounded-full bg-volt transition-[scale] duration-700 ease-out-expo ${used ? "" : "scale-y-0"}`} />
                {fact}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-steel">A made-up product. Lit facts are the ones used in this draft.</p>
      </div>
      <div className="rounded-xl bg-graphite p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] sm:p-9">
        <TabList id={id} label="Choose a format" items={outputs.map((o) => o.name)} active={active} onSelect={setActive} />
        <TabPanel id={id} active={active} className="mt-9">
          <Draft key={active} index={active} />
        </TabPanel>
      </div>
    </div>
  );
}
