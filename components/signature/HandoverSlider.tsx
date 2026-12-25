"use client";

import { useState } from "react";

const people = ["Listening", "Deciding", "Apologising", "Inventing", "Saying no"];
const machine = ["Copying", "Sorting", "Checking", "Chasing", "Reminding"];

function Side({ words, className }: { words: string[]; className: string }) {
  return (
    <div className={`gutter absolute inset-0 flex flex-col justify-center ${className}`}>
      {words.map((w) => (
        <span key={w} className="display text-[clamp(1.35rem,6.3vw,8rem)]">
          {w}
        </span>
      ))}
    </div>
  );
}

/** Two halves of a working day, divided by a line you can move. */
export function HandoverSlider() {
  const [at, setAt] = useState(50);
  return (
    <div className="relative h-[34rem] overflow-hidden lg:h-[56rem] lg:max-h-screen">
      <Side words={people} className="bg-void" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${at}%)` }}>
        <Side words={machine} className="brushed items-end text-right text-void" />
      </div>
      <p className="gutter absolute left-0 top-6 text-lg">Keep with people</p>
      <p className={`gutter absolute right-0 top-6 text-lg font-medium transition-colors ${at > 82 ? "text-frost" : "text-void"}`}>Hand to machines</p>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-volt" style={{ left: `${at}%` }}>
        <span className="absolute bottom-10 left-1/2 grid size-16 -translate-x-1/2 place-items-center rounded-full bg-volt text-white">
          <svg viewBox="0 0 24 24" className="size-7">
            <path d="m8 6-6 6 6 6M16 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <input type="range" min={5} max={95} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Move the line between people’s work and machines’ work" className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}
