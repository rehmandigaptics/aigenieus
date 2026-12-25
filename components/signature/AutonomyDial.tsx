"use client";

import { useState } from "react";

const levels = [
  { name: "Suggests", body: "It reads the case and proposes an answer. A person does everything else. A good first week for any agent." },
  { name: "Drafts", body: "It prepares the reply and fills in the form. Nothing leaves the building until someone presses send." },
  { name: "Acts with approval", body: "It carries out routine steps itself and stops at anything costly, unusual or hard to undo." },
  { name: "Acts and reports", body: "It handles the whole job within its limits, then tells you what it did. Earned with evidence, never switched on by default." },
];
/** The level at which each step stops needing a person. */
const steps = [
  { task: "Look up the customer’s order", from: 0 },
  { task: "Write the reply", from: 1 },
  { task: "Send the reply", from: 2 },
  { task: "Issue a refund under your limit", from: 3 },
  { task: "Issue a refund over your limit", from: 9 },
];

/** Drag the control; responsibility moves between the person and the agent. */
export function AutonomyDial() {
  const [level, setLevel] = useState(1);
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-[6vw]">
      <div>
        <label htmlFor="autonomy" className="text-steel">
          How much should it do alone?
        </label>
        <p aria-hidden="true" className="display type-lg mt-3 min-h-[2.1em] max-w-[10ch]">
          {levels[level].name}
        </p>
        <input
          id="autonomy"
          type="range"
          min={0}
          max={3}
          step={1}
          value={level}
          aria-valuetext={levels[level].name}
          onChange={(e) => setLevel(Number(e.target.value))}
          className="range mt-8 w-full"
          style={{ "--fill": `${(level / 3) * 100}%` } as React.CSSProperties}
        />
        <p aria-live="polite" className="mt-6 min-h-24 max-w-md text-lg text-silver">
          {levels[level].body}
        </p>
      </div>
      <ol className="self-center">
        {steps.map((s) => {
          const agent = level >= s.from;
          return (
            <li key={s.task} className="flex items-center justify-between gap-6 border-b border-gunmetal py-5">
              <span className="text-lg">{s.task}</span>
              <span className="relative grid h-9 w-32 shrink-0 grid-cols-2 rounded-full bg-gunmetal text-sm">
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1/2 rounded-full transition-[translate,background-color] duration-700 ease-out-expo ${agent ? "translate-x-full bg-volt" : "bg-frost"}`} />
                <span className={`relative grid place-items-center transition-colors duration-500 ${agent ? "text-steel" : "text-void"}`} aria-hidden={agent}>
                  Person
                </span>
                <span className={`relative grid place-items-center transition-colors duration-500 ${agent ? "text-white" : "text-steel"}`} aria-hidden={!agent}>
                  Agent
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
