"use client";

import { useState } from "react";

type Piece = string | { text: string; note: string; fix: string };
const draft: Piece[] = [
  "Our ",
  { text: "revolutionary", note: "Not a word you use. Your style guide says to describe, not boast.", fix: "new" },
  " jacket keeps you ",
  { text: "100% dry in any storm", note: "No test result supports this claim, so it can’t be published.", fix: "dry in heavy rain" },
  ". It’s made from ",
  { text: "eco-friendly", note: "Too vague to prove. The product record gives the exact material.", fix: "recycled" },
  " fabric and packs into its own pocket.",
];

/** A draft with three problems. Press each one to see why it was caught and what replaces it. */
export function VoiceCheck() {
  const [fixed, setFixed] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const flagged = draft.flatMap((p, i) => (typeof p === "string" ? [] : [i]));
  const note = last === null ? null : (draft[last] as Exclude<Piece, string>);
  const flip = (i: number) => {
    setLast(i);
    setFixed((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  };
  const done = fixed.length === flagged.length;
  return (
    <div>
      <p className="display type-xl !leading-[1.12]">
        {draft.map((p, i) =>
          typeof p === "string" ? (
            <span key={i}>{p}</span>
          ) : (
            // A real button can't wrap across lines like the words around it.
            <span
              key={i}
              role="button"
              tabIndex={0}
              aria-pressed={fixed.includes(i)}
              aria-label={fixed.includes(i) ? `${p.fix}, corrected` : `${p.text}, flagged. Correct it`}
              onClick={() => flip(i)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                flip(i);
              }}
              className={`cursor-pointer underline decoration-[0.06em] underline-offset-[0.12em] transition-colors duration-500 ${fixed.includes(i) ? "text-volt decoration-transparent" : "text-ultra decoration-wavy decoration-ultra hover:text-frost"}`}
            >
              {fixed.includes(i) ? p.fix : p.text}
            </span>
          ),
        )}
      </p>
      <p aria-live="polite" className="mt-10 min-h-16 max-w-xl text-lg text-silver">
        {note ? note.note : "Three phrases were caught before anyone saw them. Press one."}
        {done && <span className="mt-2 block text-frost">All clear. Now a person reads it.</span>}
      </p>
    </div>
  );
}
