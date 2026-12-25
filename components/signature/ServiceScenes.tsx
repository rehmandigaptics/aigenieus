"use client";

import { useState } from "react";

type Scene = { on: boolean };

/** Parts arrive one after another once their scene is showing. */
const enter = (on: boolean, i: number) => ({
  className: `transition-[opacity,translate] duration-700 ease-out-expo motion-reduce:transition-none ${on ? "" : "translate-y-10 opacity-0"}`,
  style: { transitionDelay: on ? `${350 + i * 110}ms` : "0ms" },
});
const Tick = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={`size-6 shrink-0 ${className}`} aria-hidden="true">
    <path d="m3 10.5 5 5L17.5 5" fill="none" stroke="currentColor" strokeWidth="3" />
  </svg>
);
const choice = (on: boolean) => `rounded-full border-2 px-5 py-2.5 text-left font-medium transition-colors duration-300 ${on ? "border-[#050608] bg-[#050608] text-white" : "border-current/30 hover:border-current"}`;

const steps = ["Read the message", "Found the order", "Checked the policy"];
function Agent({ on }: Scene) {
  const [answer, setAnswer] = useState("");
  return (
    <div>
      <ol>
        {steps.map((s, i) => (
          <li key={s} {...enter(on, i)}>
            <span className="flex items-center gap-5 border-b-2 border-white/35 py-3 text-[clamp(1.4rem,2.5vw,3rem)] font-semibold tracking-tight lg:py-4">
              <Tick className="lg:size-9" />
              {s}
            </span>
          </li>
        ))}
      </ol>
      <div {...enter(on, 4)}>
        <div className="mt-8 bg-white p-6 text-[#050608] lg:mt-10 lg:p-9">
          <p className="text-[clamp(1.6rem,2.9vw,3.4rem)] font-semibold leading-[1.05] tracking-tight">{answer || "Refund 120? That’s above my limit of 80."}</p>
          <div className="mt-6 flex min-h-12 flex-wrap gap-3">
            {answer ? (
              <button type="button" onClick={() => setAnswer("")} className="font-semibold underline decoration-2 underline-offset-[6px]">
                Ask me again
              </button>
            ) : (
              <>
                <button type="button" onClick={() => setAnswer("Refund sent. The customer has been told.")} className="rounded-full bg-[#050608] px-7 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#1f56e6]">
                  Approve
                </button>
                <button type="button" onClick={() => setAnswer("Understood. I’ve passed it to your team.")} className="rounded-full border-2 border-[#050608]/25 px-6 py-3 text-lg font-semibold transition-colors hover:border-[#050608]">
                  Decline
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const fields = [
  { name: "Supplier", value: "Northway Lighting" },
  { name: "Order", value: "2041" },
  { name: "Total", value: "1,284.00" },
];
function Automation({ on }: Scene) {
  const [active, setActive] = useState(2);
  const mark = (i: number) => `transition-colors duration-300 ${i === active ? "bg-[#2f6bff] text-white" : "bg-[#2f6bff]/15"}`;
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[3vw]">
      <div {...enter(on, 0)}>
        <div aria-hidden="true" className="-rotate-3 bg-white p-6 text-[#050608] shadow-[0_50px_80px_-40px_rgb(5_6_8/0.55)] lg:p-8">
          <p className="text-3xl font-semibold tracking-tight">Invoice</p>
          <p className={`mt-5 w-fit px-2 py-1 font-semibold ${mark(0)}`}>Northway Lighting</p>
          <p className="mt-3">
            Your order <span className={`px-2 py-1 font-semibold ${mark(1)}`}>2041</span>
          </p>
          <div className="my-7 space-y-3">
            {["92%", "76%", "84%", "58%"].map((w) => (
              <span key={w} className="block h-2.5 bg-[#dfe4eb]" style={{ width: w }} />
            ))}
          </div>
          <p className="flex items-center justify-between border-t-2 border-[#050608] pt-4 text-lg font-semibold">
            Total <span className={`px-2 py-1 ${mark(2)}`}>1,284.00</span>
          </p>
        </div>
      </div>
      <div>
        {fields.map((f, i) => (
          <div key={f.name} {...enter(on, i + 2)}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} className="block w-full border-b-2 border-[#050608] py-4 text-left lg:py-5">
              <span className="block text-lg text-[#59616e]">{f.name}</span>
              <span className={`block text-[clamp(1.6rem,2.7vw,3.2rem)] font-semibold leading-tight tracking-tight transition-colors duration-300 ${i === active ? "text-[#1d4fd0]" : ""}`}>{f.value}</span>
            </button>
          </div>
        ))}
        <div {...enter(on, 6)}>
          <p className="mt-5 flex items-center gap-3 text-lg font-semibold">
            <Tick className="text-[#1d4fd0]" /> Matched and filed
          </p>
        </div>
      </div>
    </div>
  );
}

const drafts = [
  { name: "Website", text: "A brass lamp that folds flat and lights a whole desk." },
  { name: "Email", text: "Small desk? Meet the lamp that folds away when you’re done." },
  { name: "Shelf label", text: "Brass. Folds flat. Made to be repaired." },
];
function Generative({ on }: Scene) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div {...enter(on, 0)}>
        <p className="text-lg text-[#c6ccd5]">Three facts in: brass, folds flat, repairable</p>
      </div>
      <p key={`${active}${on}`} aria-live="polite" className="mt-6 min-h-[4.2em] text-[clamp(2.1rem,5.2vw,6.4rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
        {drafts[active].text.split(" ").map((w, i) => (
          <span key={i}>
            <span className="fade-in inline-block" style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}>
              {w}
            </span>{" "}
          </span>
        ))}
      </p>
      <div {...enter(on, 3)}>
        <div role="group" aria-label="Where the words will be used" className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xl font-semibold lg:text-2xl">
          {drafts.map((d, i) => (
            <button key={d.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`border-b-4 py-2 transition-colors duration-300 ${i === active ? "border-[#9a8cff]" : "border-transparent text-[#a9b1bd] hover:text-white"}`}>
              {d.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const talks = [
  { q: "Can I change my delivery day?", a: "Yes. Friday or Saturday are both free. Which suits you?" },
  { q: "Is this lamp dimmable?", a: "It is, with the switch on the cord. You don’t need a special bulb." },
  { q: "I’d rather talk to someone", a: "Of course. I’m passing you to the team now, with everything you’ve told me." },
];
function Assistant({ on }: Scene) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div key={active} aria-live="polite" className="flex min-h-[19rem] flex-col justify-end gap-4 text-[clamp(1.4rem,2.5vw,3rem)] font-semibold leading-[1.1] tracking-tight lg:min-h-[min(24rem,38svh)]">
        <div {...enter(on, 0)}>
          <p className="fade-in ml-auto w-fit max-w-[80%] rounded-[1.8rem] rounded-br-sm bg-[#050608] px-7 py-5 text-white">{talks[active].q}</p>
        </div>
        <div {...enter(on, 2)}>
          <p className="fade-in w-fit max-w-[88%] rounded-[1.8rem] rounded-bl-sm bg-[#1f56e6] px-7 py-5 text-white" style={{ "--d": "0.45s" } as React.CSSProperties}>
            {talks[active].a}
          </p>
        </div>
      </div>
      <div {...enter(on, 4)}>
        <p className="mt-10 font-semibold">Ask it something</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {talks.map((t, i) => (
            <button key={t.q} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={choice(i === active)}>
              {t.q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Screen({ plain }: { plain?: boolean }) {
  const box = plain ? "border-2 border-dashed border-white/70" : "";
  return (
    <div className={`flex h-full flex-col gap-4 p-5 lg:gap-6 lg:p-8 ${plain ? "bg-[#1f56e6] text-white" : "bg-[#f1f4f8] text-[#050608]"}`}>
      <p className="flex justify-between text-lg font-semibold">
        {plain ? "Title" : "Today’s repairs"} <span className={plain ? "" : "text-[#59616e]"}>{plain ? "Count" : "3 left"}</span>
      </p>
      <div className={`flex grow flex-col justify-end p-4 lg:p-6 ${plain ? box : "items-end bg-[#050608] text-right text-white"}`}>
        <span className="max-w-[7ch] text-[clamp(1.5rem,2.6vw,3rem)] font-semibold leading-none tracking-tight">{plain ? "Current job" : "Boiler, Unit 4"}</span>
        <span className="mt-2 max-w-[14ch] leading-snug">{plain ? "One line of detail" : "Pressure keeps dropping"}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center font-semibold lg:text-lg">
        <span className={`py-4 ${plain ? box : "bg-[#dfe4eb]"}`}>{plain ? "Second action" : "Order a part"}</span>
        <span className={`py-4 ${plain ? box : "bg-[#2f6bff] text-white"}`}>{plain ? "Main action" : "Mark as fixed"}</span>
      </div>
    </div>
  );
}
function Software({ on }: Scene) {
  const [cut, setCut] = useState(46);
  return (
    <div {...enter(on, 0)}>
      <div className="relative h-[25rem] overflow-hidden border-2 border-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-white lg:h-[min(34rem,60svh)]">
        <div aria-hidden="true" className="absolute inset-0">
          <Screen />
        </div>
        <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }}>
          <Screen plain />
        </div>
        <span aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${cut}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg">
            <svg viewBox="0 0 24 24" className="size-6">
              <path d="m8 5-6 7 6 7M16 5l6 7-6 7" fill="none" stroke="#1f56e6" strokeWidth="3" />
            </svg>
          </span>
        </span>
        <input type="range" min={4} max={96} value={cut} onChange={(e) => setCut(+e.target.value)} aria-label="Slide between the sketch and the finished screen" className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      <p className="mt-4 flex justify-between text-lg font-semibold">
        <span>The sketch</span>
        <span>The finished screen</span>
      </p>
    </div>
  );
}

const ideas = [
  { name: "Sort the inbox", x: 20, y: 19, say: "Start here", why: "Useful every day, and quick to build." },
  { name: "Search old quotes", x: 63, y: 30, say: "Do it second", why: "Worth having, once the files are tidy." },
  { name: "Predict demand", x: 72, y: 76, say: "Leave it", why: "Too little history to learn from." },
  { name: "Tag photos", x: 26, y: 70, say: "Maybe later", why: "Easy to build, but few people would notice." },
];
function Strategy({ on }: Scene) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div {...enter(on, 0)}>
        <p className="mb-2 text-[#59616e]">More useful</p>
        <div className="relative h-[19rem] border-b-4 border-l-4 border-[#050608] lg:h-[min(26rem,44svh)]">
          <span className="absolute bottom-2 right-0 text-[#59616e]">More effort</span>
          {ideas.map((d, i) => (
            <button key={d.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} className="absolute -translate-x-1/2 -translate-y-1/2 p-2 text-center" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
              <span className={`mx-auto block bg-[#2f6bff] transition-[width,height,background-color] duration-500 ease-out-expo [clip-path:polygon(50%_0,95%_25%,95%_75%,50%_100%,5%_75%,5%_25%)] ${i === active ? "size-16 lg:size-24" : "size-8 !bg-[#8c95a3] lg:size-10"}`} />
              <span className="mt-1 block whitespace-nowrap font-semibold lg:text-lg">{d.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div {...enter(on, 2)}>
        <div aria-live="polite" className="mt-8">
          <p className="display text-[clamp(2.4rem,5vw,6.2rem)]">{ideas[active].say}</p>
          <p className="mt-2 text-lg lg:text-xl">{ideas[active].why}</p>
        </div>
      </div>
    </div>
  );
}

/** One working demonstration per service, in the order of `solutionLinks`. */
export const scenes = [
  { name: "AI agents", ground: "bg-[#1f56e6] text-white", View: Agent },
  { name: "Automation", ground: "bg-[#f1f4f8] text-[#050608]", View: Automation },
  { name: "Generative AI", ground: "bg-[#1d2027] text-white", View: Generative },
  { name: "Assistants", ground: "brushed text-[#050608]", View: Assistant },
  { name: "Custom software", ground: "bg-[#1f56e6] text-white", View: Software },
  { name: "Strategy", ground: "bg-[#f1f4f8] text-[#050608]", View: Strategy },
];
