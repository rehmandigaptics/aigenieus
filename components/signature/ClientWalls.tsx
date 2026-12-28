"use client";

import { useState } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

/** Two colleagues ask the same thing. Each file is open to one, both or neither. */
const people = [
  { name: "On the Harlow team", open: [true, true, false], answer: "Three months, in writing.", source: "Harlow agreement, clause 9" },
  { name: "Not on the team", open: [false, true, false], answer: "Nothing you have access to answers that.", source: "No client file quoted" },
];
const files = ["Harlow agreement", "Firm playbook", "Partner notes"];

function Lock({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path d={open ? "M8 11V8a4 4 0 0 1 7.6-1.7" : "M8 11V8a4 4 0 0 1 8 0v3"} />
    </svg>
  );
}

function Permissions() {
  const [who, setWho] = useState(0);
  const { open, answer, source } = people[who];
  return (
    <div className="flex h-full flex-col gap-5">
      <div role="group" aria-label="Who is asking?" className="grid grid-cols-2 gap-1 rounded-full bg-graphite p-1">
        {people.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={i === who} onClick={() => setWho(i)} className={`min-h-12 rounded-full px-2 text-[0.95rem] font-medium leading-tight transition-colors duration-300 sm:text-base ${i === who ? "bg-[#0b1430] text-white" : "text-silver hover:text-frost"}`}>
            {p.name}
          </button>
        ))}
      </div>
      <ul className="grid gap-2 sm:grid-cols-3">
        {files.map((f, i) => (
          <li key={f} className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 leading-tight transition-colors duration-500 sm:flex-col-reverse sm:items-start sm:gap-6 sm:py-4 ${open[i] ? "bg-volt text-white" : "bg-gunmetal text-steel"}`}>
            <span>
              <span className="block font-semibold">{f}</span>
              <span className="text-base">{open[i] ? "Can open" : "Closed"}</span>
            </span>
            <Lock open={open[i]} />
          </li>
        ))}
      </ul>
      <div className="flex flex-1 flex-col justify-center gap-3 rounded-xl bg-white p-5 sm:p-6">
        <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-volt px-4 py-3 leading-snug text-white">What notice did we agree with Harlow?</p>
        <div aria-live="polite" className="grid min-h-[5.5rem] max-w-[90%] content-center self-start rounded-2xl rounded-bl-md bg-[#e9eef6] px-4 py-3 leading-snug">
          <p className="font-semibold">{answer}</p>
          <p className="mt-1 text-base text-steel">{source}</p>
        </div>
      </div>
    </div>
  );
}

/** Files and assistant sit together inside the wall. Public models outside are not trained on them. */
function OwnCloud() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <div className="flex flex-1 flex-col justify-between gap-8 rounded-2xl border-[10px] border-[#c6ccd5] bg-[#0a1230] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:border-[14px] sm:p-7">
        <p className="text-lg font-semibold">Your cloud</p>
        <div className="flex items-center justify-center">
          <div className="grid gap-2.5">
            {["Contracts", "Advice", "Emails"].map((d) => (
              <span key={d} className="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-2.5 sm:px-4">
                <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />
                </svg>
                {d}
              </span>
            ))}
          </div>
          <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="h-32 w-7 shrink-0 text-[#8fb0ff] sm:w-20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 9">
            {["M4 14C60 14 50 60 96 60", "M4 60H96", "M4 106C60 106 50 60 96 60"].map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" className="motion-safe:animate-[flow_1.1s_linear_infinite]" />
            ))}
          </svg>
          <span className="grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-volt sm:size-24">
            <svg viewBox="0 0 40 40" className="size-10 sm:size-12">
              <path d="M31.3 11.5A14 14 0 1 0 34 20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
              <circle cx="20" cy="20" r="5" fill="#fff" />
            </svg>
          </span>
        </div>
        <p className="text-silver">Answers are written in here, too.</p>
      </div>
      <div className="mt-5 flex flex-col justify-between gap-x-4 rounded-xl border border-dashed sm:flex-row sm:items-center border-[#8fb0ff]/70 px-5 py-3.5">
        <span>Public models</span>
        <span className="font-semibold">Not trained on this</span>
      </div>
    </div>
  );
}

const heading = "display text-[clamp(1.5rem,2.2vw,2.5rem)] !leading-[1.05]";

export function ClientWalls() {
  return (
    <section className="brushed py-24 text-void lg:py-36">
      <div className="gutter">
        <SplitReveal className="display text-[clamp(2.3rem,5vw,6rem)]">Walls that hold</SplitReveal>
        <Reveal className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-16 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-5">
          <div className="day flex flex-col gap-8 rounded-2xl p-6 sm:p-8 xl:p-10">
            <div className="flex-1">
              <Permissions />
            </div>
            <div>
              <h3 className={heading}>Same permissions</h3>
              <p className="mt-4 max-w-xl text-lg leading-snug text-silver">The system respects the same permissions your people have. If someone can’t open a client’s file, it won’t quote from it either.</p>
            </div>
          </div>
          <div className="blue flex flex-col gap-8 rounded-2xl p-6 sm:p-8 xl:p-10">
            <div className="flex-1">
              <OwnCloud />
            </div>
            <div>
              <h3 className={heading}>Your own cloud</h3>
              <p className="mt-4 max-w-xl text-lg leading-snug text-silver">It can run in your own cloud, and client material isn’t used to train public models. Privileged work stays privileged.</p>
            </div>
          </div>
        </Reveal>
        <p className="mt-5 text-base">The client and files shown are examples.</p>
      </div>
    </section>
  );
}
