"use client";

import { useState, type ReactNode } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

function Tick({ className = "bg-volt text-white" }: { className?: string }) {
  return (
    <span className={`grid size-6 shrink-0 place-items-center rounded-full ${className}`}>
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5 9.5 17 19 7.5" />
      </svg>
    </span>
  );
}

const steps = ["Read the order", "Check the stock", "Write to the supplier", "Update the records"];

function Pause() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="grid h-full items-center gap-8 sm:grid-cols-2 sm:gap-6 xl:gap-12">
      <button
        type="button"
        role="switch"
        aria-checked={!paused}
        aria-label="Agent running"
        onClick={() => setPaused(!paused)}
        className={`relative mx-auto aspect-[2.1] w-full max-w-72 rounded-full shadow-[inset_0_4px_18px_rgba(0,0,0,0.35)] transition-colors duration-500 sm:max-w-none 2xl:max-w-md ${paused ? "bg-white/15" : "bg-volt"}`}
      >
        <span className={`absolute inset-y-[7%] left-[3.5%] grid aspect-square place-items-center rounded-full bg-gradient-to-b from-white to-[#cfd6e2] text-[#0b1430] shadow-[0_14px_30px_rgba(0,0,0,0.4)] transition-transform duration-500 ease-out-expo motion-reduce:transition-none ${paused ? "" : "translate-x-[116%]"}`}>
          <svg viewBox="0 0 40 40" className="w-2/5" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M12 7.5v25a1.5 1.5 0 0 0 2.3 1.3l19-12.5a1.5 1.5 0 0 0 0-2.6l-19-12.5A1.5 1.5 0 0 0 12 7.5z" : "M11 7h6v26h-6zM23 7h6v26h-6z"} />
          </svg>
        </span>
      </button>
      <div>
        <p aria-live="polite" className="text-lg font-semibold xl:text-xl">
          {paused ? "Paused. Work kept." : "Working"}
        </p>
        <ol className="mt-4 grid gap-2">
          {steps.map((s, i) => (
            <li key={s} className={`flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-2.5 leading-tight ${i < 3 ? "bg-white/10" : "border border-white/15 text-silver"}`}>
              {s}
              {i < 2 && <Tick />}
              {i === 2 && (
                <span aria-hidden="true" className="h-2 w-14 shrink-0 overflow-hidden rounded-full bg-white/15">
                  <span className={`block h-full w-3/5 rounded-full ${paused ? "bg-white/60" : "bg-volt motion-safe:animate-pulse"}`} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Source() {
  const [found, setFound] = useState(false);
  const bar = "block h-2.5 rounded-full bg-[#dfe5ee]";
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-2xl rounded-bl-md bg-white p-5">
        <p className="text-lg leading-snug">Yes, it can still go back. Returns are open for 30 days.</p>
        <button type="button" aria-pressed={found} onClick={() => setFound(!found)} className="mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-volt px-5 font-medium text-white transition-colors duration-300 hover:bg-[#0b1430]">
          Returns policy, page 4
          <svg viewBox="0 0 24 24" className={`size-4 transition-transform duration-500 ${found ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 rounded-xl bg-white p-5 shadow-[0_10px_30px_rgba(11,20,48,0.08)] sm:p-6">
        <span className={`${bar} w-1/3`} />
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-10/12`} />
        <p className={`-mx-2 rounded-lg px-2 py-1.5 font-medium transition-colors duration-500 ${found ? "bg-volt text-white" : "text-steel"}`}>Items may be returned within 30 days.</p>
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-7/12`} />
      </div>
    </div>
  );
}

function Line() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-center">
      <p className="ml-[68%] -translate-x-1/2 whitespace-nowrap text-center font-semibold">Your limit: 250</p>
      <div className="relative mt-3 py-4">
        <span className="absolute bottom-16 left-[68%] top-0 w-1 -translate-x-1/2 rounded-full bg-white" />
        <div className="grid gap-5">
          {[["Refund of 40", "11%"], ["Refund of 120", "33%"], ["Refund of 310", "68%"]].map(([name, width], i) => (
            <div key={name}>
              <div className="relative h-10 rounded-full bg-gunmetal">
                <span className="absolute inset-y-0 left-0 rounded-full bg-volt" style={{ width }} />
                {i === 2 && <span className="absolute left-[68%] top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-volt bg-white" />}
              </div>
              <p className="mt-2.5 flex items-center justify-between gap-3">
                <span className="text-silver">{name}</span>
                <span className="font-semibold">{i === 2 ? "Stopped. Asks you." : "Done"}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Signature() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-between gap-6 rounded-xl bg-[#f7f8fa] p-5 text-[#050608] shadow-[0_18px_40px_rgba(11,20,48,0.22)] sm:p-7">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
        {[["Approved", "Order for 40 desks"], ["When", "Tuesday, 14:02"], ["Shown", "Quote, budget and two other prices"]].map(([k, v]) => (
          <div key={k}>
            <dt className="text-[#59616e]">{k}</dt>
            <dd className="mt-0.5 font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
      <div>
        <svg viewBox="0 0 620 170" className="h-24 w-full sm:h-32" preserveAspectRatio="xMinYMid meet" fill="none" stroke="#1d4fd8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 122C58 40 96 4 104 34S62 144 86 144s54-74 78-74-12 62 12 62 42-68 66-68-18 68 12 68 48-86 108-98M150 156c120-22 260-30 420-22" />
        </svg>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#050608] pt-4">
          <span className="font-semibold">Office manager</span>
          <span className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            Can’t be edited
          </span>
        </div>
      </div>
    </div>
  );
}

const details: { title: string; body: string; tone: string; text: string; art: ReactNode }[] = [
  { title: "The pause", body: "One press stops an agent mid-task. Its work is kept, so nothing has to start again.", tone: "blue lg:col-span-7", text: "text-silver", art: <Pause /> },
  { title: "The source", body: "Every answer carries a line back to the page it came from. Press it and you’re there.", tone: "day lg:col-span-5", text: "text-silver", art: <Source /> },
  { title: "The line", body: "A limit is a place, not a warning. When an agent reaches it, it stops and asks.", tone: "bg-graphite lg:col-span-5", text: "text-silver", art: <Line /> },
  { title: "The signature", body: "Who approved it, when and what they were shown. Written once and never edited.", tone: "brushed text-[#050608] lg:col-span-7", text: "", art: <Signature /> },
];

/** Four details of the interface, each one working. */
export function CloseUps() {
  return (
    <section className="gutter py-24 lg:py-36">
      <SplitReveal className="display text-[clamp(2.3rem,5vw,6rem)]">Details, up close</SplitReveal>
      <Reveal className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
        {details.map((d) => (
          <article key={d.title} className={`flex flex-col gap-8 rounded-2xl p-6 sm:p-8 xl:gap-10 xl:p-10 ${d.tone}`}>
            <div className="flex-1">{d.art}</div>
            <div>
              <h3 className="display text-[clamp(1.7rem,2.6vw,3rem)] !leading-none">{d.title}</h3>
              <p className={`mt-4 max-w-lg text-lg leading-snug ${d.text}`}>{d.body}</p>
            </div>
          </article>
        ))}
      </Reveal>
      <p className="mt-5 text-base text-steel">The tasks and amounts shown are examples.</p>
    </section>
  );
}
