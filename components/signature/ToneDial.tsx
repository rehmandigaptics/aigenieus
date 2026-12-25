"use client";

import { useState } from "react";

const tones = [
  { name: "Formal", text: "Thank you for your message. Your delivery is scheduled for Thursday between 9 am and 1 pm. Please let us know if you require an alternative time." },
  { name: "Plain", text: "Your delivery is coming on Thursday, between 9 am and 1 pm. If that doesn’t work, tell me and I’ll move it." },
  { name: "Warm", text: "Good news, it’s nearly with you! Thursday morning, any time from 9 to 1. Not going to be in? No trouble, we’ll find another day." },
];

/** One answer, three voices. The facts stay fixed while the tone moves. */
export function ToneDial() {
  const [tone, setTone] = useState(1);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-[6vw]">
      <p key={tone} aria-live="polite" className="fade-in min-h-[14rem] text-[clamp(1.45rem,2.9vw,3.2rem)] font-medium leading-[1.2] tracking-[-0.03em] lg:min-h-[16rem]">
        {tones[tone].text}
      </p>
      <div>
        <label htmlFor="tone" className="text-lg">
          Tone: <strong>{tones[tone].name}</strong>
        </label>
        <input id="tone" type="range" min={0} max={2} step={1} value={tone} aria-valuetext={tones[tone].name} onChange={(e) => setTone(Number(e.target.value))} className="range mt-4 w-full" style={{ "--fill": `${tone * 50}%` } as React.CSSProperties} />
        <p className="mt-3 text-steel">The time and the promise never change. Only the manner does.</p>
      </div>
    </div>
  );
}
