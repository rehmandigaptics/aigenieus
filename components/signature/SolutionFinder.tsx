"use client";

import Link from "next/link";
import { useState } from "react";
import { NeedArt } from "@/components/signature/NeedArt";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { solutionLinks } from "@/lib/site";

const needs = [
  { say: "We retype the same information into three systems", pick: 1, why: "The steps are known and the rules are clear, so this is automation. It’s usually the quickest place to see a result." },
  { say: "Customers wait hours for answers we already have", pick: 3, why: "The answers exist. They need a front door that’s open all night and knows when to fetch a person." },
  { say: "Every case is slightly different, and someone has to think", pick: 0, why: "When the route changes each time, a fixed workflow breaks. An agent can choose its next step, inside limits you set." },
  { say: "We spend days writing things that start from the same facts", pick: 2, why: "Give a model your facts, your voice and a clear format. Your people edit instead of starting from nothing." },
  { say: "No product does what we need", pick: 4, why: "If the way you work is the advantage, the software should follow it. That’s a build." },
  { say: "Everyone says AI. We don’t know where to begin", pick: 5, why: "Start with a short, honest look at your work. Some of it will suit AI and some of it won’t." },
];

const says = needs.map((n) => `“${n.say}”`);
const tab = (on: boolean) =>
  `relative flex items-start border-t py-5 text-left text-base leading-snug transition-colors duration-300 before:absolute before:inset-x-0 before:-top-px before:h-0.5 before:origin-left before:bg-volt before:transition-transform before:duration-700 before:ease-out-expo motion-reduce:before:transition-none lg:py-6 lg:text-lg lg:leading-snug ${on ? "border-gunmetal text-frost" : "border-gunmetal text-steel before:scale-x-0 hover:text-frost"}`;

/** Six familiar complaints in one line. Choosing one draws its answer beneath. */
export function SolutionFinder() {
  const [active, setActive] = useState(0);
  const need = needs[active];
  const pick = solutionLinks[need.pick];
  return (
    <div>
      <TabList id="need" label="Choose the sentence that sounds like you" items={says} active={active} onSelect={setActive} className="grid grid-cols-2 gap-x-5 lg:grid-cols-6 lg:gap-x-6" itemClassName={tab} />
      <TabPanel id="need" active={active} className="mt-6 grid overflow-hidden rounded-2xl bg-[#0b1430] bg-[radial-gradient(90%_70%_at_50%_24%,#1b3277,transparent)] lg:mt-8 lg:bg-[radial-gradient(56%_95%_at_29%_50%,#1b3277,transparent)] lg:min-h-[30rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div key={active} className="p-5 sm:p-10 lg:p-12">
          <NeedArt index={active} />
        </div>
        <div key={`t${active}`} className="fade-in flex min-h-[23.5rem] lg:min-h-0 flex-col justify-between gap-10 p-6 sm:p-10 lg:p-12 lg:pl-4">
          <div>
            <p className="text-silver">We’d start with</p>
            <h3 className="display mt-3 text-[clamp(1.9rem,3vw,3.6rem)] !leading-[1.02]">{pick.label}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-silver">{need.why}</p>
          </div>
          <Link href={pick.href} aria-label={`See how it works: ${pick.label}`} className="group inline-flex w-fit items-center gap-3 rounded-full bg-frost px-6 py-3.5 font-medium text-void transition-colors duration-300 hover:bg-volt hover:text-white">
            See how it works
            <svg viewBox="0 0 20 20" className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true">
              <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Link>
        </div>
      </TabPanel>
    </div>
  );
}
