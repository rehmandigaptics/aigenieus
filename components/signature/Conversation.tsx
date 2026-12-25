"use client";

import { useId, useRef, useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Line = { who: "customer" | "assistant" | "person" | "event"; text: string };
const channels: { name: string; frame: string; note: string; lines: Line[] }[] = [
  {
    name: "Website",
    frame: "Website chat",
    note: "It answers from your own pages and shows which one it used.",
    lines: [
      { who: "customer", text: "Does the oak table fit six?" },
      { who: "assistant", text: "Yes. It’s 180 cm long, which seats six comfortably, or eight for a squeeze." },
      { who: "event", text: "Source: Oak dining table, size guide" },
      { who: "customer", text: "Can it get up a narrow staircase?" },
      { who: "assistant", text: "The legs come off, so the largest piece is the top at 180 by 90 cm. If you send me the width of the stairs, I’ll check." },
    ],
  },
  {
    name: "Phone",
    frame: "Phone call, transcribed",
    note: "It speaks, listens and copes with being interrupted. It says it’s an assistant at the start.",
    lines: [
      { who: "assistant", text: "Hello, you’re through to the clinic’s virtual assistant. How can I help?" },
      { who: "customer", text: "I need to move Thursday, sorry, no, my Friday appointment." },
      { who: "assistant", text: "Your Friday appointment, no problem. I have Monday at nine or Tuesday at two." },
      { who: "customer", text: "Tuesday." },
      { who: "assistant", text: "Done. Tuesday at two. You’ll get a text to confirm." },
    ],
  },
  {
    name: "Handover",
    frame: "Website chat",
    note: "The person who takes over sees the whole conversation, so nobody has to explain twice.",
    lines: [
      { who: "customer", text: "This is the third time it’s arrived broken. I’m really fed up." },
      { who: "assistant", text: "I’m sorry. Three times is not acceptable, and I’d like a person to put this right. I’m bringing in someone from the team now." },
      { who: "event", text: "Conversation and order history passed to Sam" },
      { who: "person", text: "Hi, Sam here. I’ve read everything above and seen the photos. I’m checking the next one myself before it leaves." },
    ],
  },
  {
    name: "Staff help",
    frame: "Team chat",
    note: "The same approach works inside the company, with answers limited to what each person may see.",
    lines: [
      { who: "customer", text: "How much leave can I carry over?" },
      { who: "assistant", text: "Up to five days, used by the end of March. You have three left, so all of them carry over." },
      { who: "event", text: "Source: Leave policy, section 4" },
      { who: "customer", text: "Can you book the 28th to the 30th?" },
      { who: "assistant", text: "Requested. Your manager has been asked to approve it." },
    ],
  },
];

const styles = {
  customer: "self-end rounded-2xl rounded-br-sm bg-gunmetal",
  assistant: "self-start rounded-2xl rounded-bl-sm bg-volt text-white",
  person: "self-start rounded-2xl rounded-bl-sm bg-frost text-void",
  event: "self-center text-sm text-steel",
};

function Thread({ lines }: { lines: Line[] }) {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("li", { opacity: 0, y: 18, scale: 0.94, duration: 0.7, ease: "expo.out", stagger: 0.55, scrollTrigger: { trigger: root.current, start: "top 78%", once: true } });
      });
    },
    { scope: root },
  );
  return (
    <ol ref={root} className="flex min-h-[27rem] flex-col justify-end gap-3 p-5 sm:p-7">
      {lines.map((l) => (
        <li key={l.text} className={`max-w-[34ch] ${l.who === "event" ? "" : "px-4 py-3"} leading-snug ${styles[l.who]}`}>
          <span className="sr-only">{l.who === "event" ? "" : `${l.who}: `}</span>
          {l.text}
        </li>
      ))}
    </ol>
  );
}

/** Four real-feeling conversations, told line by line. */
export function Conversation() {
  const id = useId();
  const [active, setActive] = useState(0);
  const channel = channels[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-[8vw]">
      <div>
        <TabList
          id={id}
          label="Choose a conversation"
          items={channels.map((c) => c.name)}
          active={active}
          onSelect={setActive}
          className="flex flex-wrap gap-x-7 lg:flex-col lg:items-start"
          itemClassName={(on) => `display py-1.5 text-left transition-colors duration-500 text-[clamp(1.6rem,6.2vw,7rem)] ${on ? "text-frost" : "text-[#4b525e] hover:text-steel"}`}
        />
        <p aria-live="polite" className="mt-6 min-h-20 max-w-md text-lg text-silver">
          {channel.note}
        </p>
      </div>
      <TabPanel id={id} active={active} className="overflow-hidden rounded-[2rem] bg-graphite shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_50px_120px_-40px_rgb(47_107_255/0.45)]">
        <div className="flex items-center justify-between border-b border-gunmetal px-6 py-4">
          <span className="font-semibold">{channel.frame}</span>
          <span className="text-sm text-steel">Written example</span>
        </div>
        <Thread key={active} lines={channel.lines} />
      </TabPanel>
    </div>
  );
}
