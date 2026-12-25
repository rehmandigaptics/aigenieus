"use client";

import { useState } from "react";

const signs = [
  { text: "It happens every week, or more often", weight: 2 },
  { text: "Two people would do it the same way", weight: 2 },
  { text: "The information is already on a screen somewhere", weight: 1 },
  { text: "You can tell quickly whether it was done right", weight: 2 },
  { text: "A mistake can be undone", weight: 1 },
];
const verdicts = [
  { at: 0, title: "Tick what’s true", body: "Think of one task your team repeats, then mark each line that fits." },
  { at: 1, title: "Not this one yet", body: "It may still be worth improving, but it would make a frustrating first project." },
  { at: 4, title: "Worth a conversation", body: "There’s something here. Usually one part of the task suits automation and another part stays with a person." },
  { at: 6, title: "A strong first job", body: "Frequent, consistent and easy to check. This is the kind of task we’d hope to start with." },
];

/** A quick, honest test for whether a task suits automation. */
export function JobScorer() {
  const [on, setOn] = useState<boolean[]>(signs.map(() => false));
  const score = signs.reduce((sum, s, i) => sum + (on[i] ? s.weight : 0), 0);
  const verdict = verdicts.findLast((v) => score >= v.at)!;
  return (
    <div className="brushed gutter grid gap-10 py-20 text-void lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw] lg:py-32">
      <fieldset>
        <legend className="display type-lg max-w-[14ch]">Is your task a good first job?</legend>
        <div className="mt-8">
          {signs.map((s, i) => (
            <label key={s.text} className="group flex cursor-pointer items-center gap-5 border-t border-void/25 py-4 text-lg font-medium lg:text-xl">
              <input type="checkbox" checked={on[i]} onChange={() => setOn((v) => v.map((x, k) => (k === i ? !x : x)))} className="peer sr-only" />
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-void transition-colors duration-300 peer-checked:bg-void peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-volt">
                <svg viewBox="0 0 20 20" className={`size-4 text-frost transition-[scale] duration-500 ease-out-expo ${on[i] ? "" : "scale-0"}`}>
                  <path d="m3 10.5 4.5 4.5L17 5.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {s.text}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="flex flex-col justify-end">
        <div aria-hidden="true" className="flex h-24 items-end gap-1.5 lg:h-44">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`grow rounded-sm transition-colors duration-500 ${i < score ? "bg-volt" : "bg-void/20"}`} style={{ height: `${30 + i * 10}%`, transitionDelay: `${i * 40}ms` }} />
          ))}
        </div>
        <p className="display type-lg mt-8">{verdict.title}</p>
        <p className="mt-3 min-h-24 text-lg">{verdict.body}</p>
      </div>
    </div>
  );
}
