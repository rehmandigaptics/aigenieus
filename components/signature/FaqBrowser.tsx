"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/lib/content";

const more = {
  Working: [
    { q: "How long does a first project take?", a: "It depends on the task and how quickly we can reach the systems involved. We keep the first version deliberately small, and you’ll have a timeline before you agree to anything." },
    { q: "How much of our time will you need?", a: "One person who knows the task well, for a few hours a week. Someone from your IT side joins at the start and again before launch." },
    { q: "Can you work with our developers?", a: "Yes. We’re happy to build alongside them, review each other’s code and leave them in charge of it at the end." },
    { q: "What if the pilot shows it isn’t worth doing?", a: "Then we’ll say so. You keep the findings, and you’ve avoided a much larger bill." },
  ],
  "Data and safety": [
    { q: "Where does our data live?", a: "Wherever we agree. That can be your own cloud account, a region you choose or a model that runs entirely on your infrastructure." },
    { q: "Can someone trick the AI into ignoring its rules?", a: "People will try. That’s why the important limits sit in ordinary code around the model. Even if the model is fooled, it doesn’t have permission to do the damage." },
    { q: "Can we delete everything?", a: "Yes. We agree how long records are kept, and deletion is part of the design rather than a request you have to chase." },
  ],
  Technology: [
    { q: "Which AI models do you use?", a: "Whichever suits the job. We compare several on your real examples and build so the model can be changed later without starting again." },
    { q: "Does it have to be AI?", a: "No. If a simple rule or a better form solves it, that’s what we’ll suggest. It’s cheaper to run and easier to trust." },
    { q: "What does it cost to run afterwards?", a: "There are hosting and model fees, which depend on use. We estimate them before the build and set alerts so they can’t creep up unnoticed." },
  ],
};
const groups = { "Getting started": faqs.map(({ q, a }) => ({ q, a })), ...more };
const names = ["All", ...Object.keys(groups)] as ("All" | keyof typeof groups)[];

/** Every question, filtered by subject or by typing. */
export function FaqBrowser() {
  const [group, setGroup] = useState<(typeof names)[number]>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const pool = group === "All" ? Object.values(groups).flat() : groups[group];
  const items = pool.filter(({ q, a }) => words.every((w) => `${q} ${a}`.toLowerCase().includes(w)));
  const index = items.findIndex((i) => i.q === open);

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-[6vw]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <label htmlFor="faq-search" className="text-silver">
          Search
        </label>
        <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “cost”" className="mt-1 block w-full border-b-2 border-gunmetal bg-transparent py-3 text-xl transition-colors placeholder:text-[#6d7684] hover:border-steel focus:border-volt focus:outline-none" />
        <div role="group" aria-label="Filter by subject" className="mt-8 flex flex-wrap gap-x-6 gap-y-1 lg:flex-col lg:items-start">
          {names.map((n) => (
            <button key={n} type="button" aria-pressed={n === group} onClick={() => setGroup(n)} className={`py-1.5 text-xl font-semibold tracking-tight transition-colors ${n === group ? "text-volt" : "text-steel hover:text-frost"}`}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-[32rem]">
        <p role="status" className="sr-only">
          {items.length} questions shown
        </p>
        {items.length ? (
          <Accordion items={items} open={index < 0 ? null : index} onOpen={(i) => setOpen(i === null ? null : items[i].q)} />
        ) : (
          <div className="py-10">
            <p className="display type-lg">No answer for “{query}” yet</p>
            <p className="mt-4 text-lg text-silver">Try another word, or ask us and we’ll add it.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setGroup("All");
              }}
              className="mt-6 rounded-full border border-steel/50 px-6 py-3 transition-colors hover:border-frost"
            >
              Show all questions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
