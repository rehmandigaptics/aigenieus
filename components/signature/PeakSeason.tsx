"use client";

import { useState } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const TOTAL = 108;
/** Each square's place in the queue: scattered, but the same on every visit. */
const queue = Array.from({ length: TOTAL }, (_, i) => (i * 37 + 11) % TOTAL);
const forPeople = new Set([5, 20, 50, 70, 88, 101]);

const days = [
  { name: "An ordinary Tuesday", asked: TOTAL / 3, line: "A steady day of questions." },
  { name: "Peak season", asked: TOTAL, line: "Three times the questions." },
];

const legend = [
  { name: "Answered right away", swatch: "bg-volt" },
  { name: "Passed to a person", swatch: "bg-white" },
];

/** Two days, one after the other. The queue triples and the service doesn’t change. */
export function PeakSeason() {
  const [day, setDay] = useState(0);
  const { asked, line } = days[day];
  return (
    <section className="day py-24 lg:py-36">
      <div className="gutter">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-[6vw]">
          <SplitReveal className="display max-w-[12ch] text-[clamp(2.3rem,4.6vw,5.4rem)]">Same speed, same promise</SplitReveal>
          <div role="group" aria-label="Choose a day" className="grid grid-cols-[1.35fr_1fr] gap-1 self-end rounded-full bg-graphite p-1 lg:w-[27rem] lg:justify-self-end">
            {days.map((d, i) => (
              <button key={d.name} type="button" aria-pressed={i === day} onClick={() => setDay(i)} className={`min-h-12 rounded-full px-3 text-base font-medium transition-colors duration-300 ${i === day ? "bg-[#0b1430] text-white" : "text-silver hover:text-frost"}`}>
                {d.name}
              </button>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          <div className="blue flex flex-col justify-between gap-10 rounded-2xl p-6 sm:p-8 lg:col-span-7 lg:p-[clamp(1.75rem,2.4vw,2.75rem)]">
            <p aria-live="polite" className="text-xl font-semibold lg:text-2xl">
              {line}
            </p>
            <div aria-hidden="true" className="grid grid-cols-12 gap-1.5 sm:grid-cols-[repeat(18,minmax(0,1fr))] sm:gap-2 lg:grid-cols-12 xl:gap-2.5 2xl:grid-cols-[repeat(18,minmax(0,1fr))]">
              {queue.map((place, i) => {
                const on = place < asked;
                return (
                  <span key={i} className="grid aspect-square place-items-center rounded-[22%] bg-white/[0.06]">
                    <span
                      className={`size-full rounded-[22%] transition-[scale,opacity] duration-500 ease-out-expo motion-reduce:transition-none ${forPeople.has(place) ? "bg-white" : "bg-volt"} ${on ? "" : "scale-0 opacity-0"}`}
                      style={{ transitionDelay: day && place >= TOTAL / 3 ? `${(place - TOTAL / 3) * 9}ms` : "0ms" }}
                    />
                  </span>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-2 text-silver">
              {legend.map((l) => (
                <span key={l.name} className="flex items-center gap-2.5">
                  <span className={`size-3.5 rounded ${l.swatch}`} /> {l.name}
                </span>
              ))}
              <span className="text-steel sm:ml-auto">An example</span>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-5 lg:gap-5">
            <div className="flex flex-col justify-between gap-8 rounded-2xl bg-white p-6 sm:p-8 lg:p-[clamp(1.75rem,2.4vw,2.75rem)]">
              <div>
                <h3 className="display text-[clamp(1.7rem,2.6vw,3rem)] !leading-none">Same speed</h3>
                <p className="mt-4 text-lg leading-snug text-silver">When orders triple, questions do too. The assistant keeps answering at the same speed and passes only the hard ones on.</p>
              </div>
              <div aria-hidden="true" className="space-y-2.5">
                {["Tuesday", "Peak"].map((name, i) => (
                  <div key={name} className="grid grid-cols-[5rem_1fr] items-center gap-3">
                    <span className={i === day ? "font-semibold" : "text-steel"}>{name}</span>
                    <span className="block h-3 rounded-full bg-[#e9eef6]">
                      <span className={`block h-full w-1/4 rounded-full transition-colors duration-500 ${i === day ? "bg-volt" : "bg-[#a9b9dd]"}`} />
                    </span>
                  </div>
                ))}
                <p className="pl-[5.75rem] text-base text-steel">Time to reply</p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-2xl bg-white p-6 sm:p-8 lg:p-[clamp(1.75rem,2.4vw,2.75rem)]">
              <div>
                <h3 className="display text-[clamp(1.7rem,2.6vw,3rem)] !leading-none">Same promise</h3>
                <p className="mt-4 text-lg leading-snug text-silver">Refunds above your limit wait for a person, whatever the season. So do messages from anyone who’s upset.</p>
              </div>
              <div aria-hidden="true" className="flex items-center justify-between gap-4 rounded-xl bg-[#e9eef6] px-5 py-4">
                <span className="leading-snug">
                  <span className="block font-semibold">Refund over the limit</span>
                  <span className="block text-base text-steel">Waiting for a person</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-volt text-white">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
