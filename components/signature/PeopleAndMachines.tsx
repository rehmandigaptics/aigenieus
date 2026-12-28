"use client";

import { useState } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const pairs = [
  { keep: "Listening", keepNote: "to the customer on the phone", give: "Copying", giveNote: "their order into the system" },
  { keep: "Deciding", keepNote: "what matters most today", give: "Sorting", giveNote: "the inbox before you’re in" },
  { keep: "Apologising", keepNote: "in person, and meaning it", give: "Checking", giveNote: "where the parcel went" },
  { keep: "Inventing", keepNote: "a better way to do it", give: "Chasing", giveNote: "the invoice, politely" },
  { keep: "Saying no", keepNote: "kindly, with a reason", give: "Reminding", giveNote: "everyone about Thursday" },
];

const word = "display block text-[clamp(1.1rem,3.1vw,3.6rem)] !leading-[1.05]";
const note = "mt-2 block text-base leading-snug sm:text-lg";
const tile = "flex min-h-32 flex-col justify-center rounded-2xl py-5 transition-colors duration-500 lg:min-h-36";

/** Five pairs of work. Hand the right-hand job over and the left-hand one gets its time back. */
export function PeopleAndMachines() {
  const [given, setGiven] = useState([true, true, true, true, false]);
  const count = given.filter(Boolean).length;
  return (
    <section className="gutter bg-void py-24 lg:py-36">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <SplitReveal className="display max-w-[14ch] text-[clamp(2.1rem,5vw,6rem)]">What to keep, what to hand over</SplitReveal>
        <p className="max-w-sm text-balance text-lg text-silver lg:self-end lg:text-xl">Press a pair to hand the job over, or to take it back.</p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-2 text-lg font-semibold lg:mt-16 lg:text-xl">
        <p>Keep with people</p>
        <p className="text-right">Hand to machines</p>
      </div>
      <Reveal className="mt-5 grid gap-2 lg:gap-3">
        {pairs.map((p, i) => {
          const on = given[i];
          return (
            <button
              key={p.give}
              type="button"
              role="switch"
              aria-checked={on}
              aria-label={`Hand over: ${p.give} ${p.giveNote}. Makes room for: ${p.keep} ${p.keepNote}.`}
              onClick={() => setGiven((g) => g.map((v, j) => (j === i ? !v : v)))}
              className="group relative grid w-full cursor-pointer grid-cols-2 gap-2 rounded-2xl text-left lg:gap-3"
            >
              <span className={`${tile} pl-4 pr-9 sm:pl-8 sm:pr-14 xl:pl-10 ${on ? "blue" : "bg-graphite text-steel"}`}>
                <span className={word}>{p.keep}</span>
                <span className={`${note} ${on ? "text-silver" : ""}`}>{on ? p.keepNote : "when there’s time"}</span>
              </span>
              <span className={`${tile} items-end pl-9 pr-4 text-right sm:pl-14 sm:pr-8 xl:pr-10 ${on ? "brushed text-[#050608]" : "bg-gunmetal text-frost"}`}>
                <span className={word}>{p.give}</span>
                <span className={note}>{on ? p.giveNote : "still on your desk"}</span>
              </span>
              <span className={`absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-4 ring-void transition-[background-color,color,scale] duration-300 group-hover:scale-110 sm:size-14 ${on ? "bg-volt text-white" : "bg-white text-[#050608]"}`}>
                <svg viewBox="0 0 24 24" className="size-5 sm:size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={on ? "M5 12.5 9.5 17 19 7.5" : "M5 12h14M13 6l6 6-6 6"} />
                </svg>
              </span>
            </button>
          );
        })}
      </Reveal>
      <p aria-live="polite" className="mt-6 text-lg text-silver">
        {count === 5 ? "All five handed over. The day is yours." : `${count} of 5 handed over`}
      </p>
    </section>
  );
}
