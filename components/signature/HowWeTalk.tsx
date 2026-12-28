import type { ReactNode } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

function Channel() {
  const lines = [
    { who: "Your sales lead", text: "Can it handle orders in French?", mine: true },
    { who: "Our engineer", text: "Yes. It’s in today’s version, so try one.", mine: false },
    { who: "Your support lead", text: "Good, I was about to ask that.", mine: true },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      {lines.map((l) => (
        <div key={l.who} className={`flex max-w-[92%] flex-col gap-1.5 sm:max-w-[75%] ${l.mine ? "self-start" : "items-end self-end"}`}>
          <span className="text-base text-silver">{l.who}</span>
          <p className={`rounded-2xl px-5 py-3.5 text-lg leading-snug ${l.mine ? "rounded-bl-md bg-white text-[#050608]" : "rounded-br-md bg-volt text-white"}`}>{l.text}</p>
        </div>
      ))}
    </div>
  );
}

function Update() {
  const parts = [
    ["Did", "Connected the order inbox."],
    ["Learned", "One order in ten has no reference."],
    ["Need from you", "Ten of those, so we can test them."],
  ];
  return (
    <div className="relative mx-auto h-full max-w-lg pt-4">
      <span className="absolute inset-x-6 top-0 h-16 rounded-xl bg-[#d9e0ec]" />
      <span className="absolute inset-x-3 top-2 h-16 rounded-xl bg-[#e6ebf4]" />
      <dl className="relative grid h-[calc(100%-0.25rem)] content-center gap-2 rounded-xl bg-[#f1f4f8] p-3 shadow-[0_14px_34px_rgba(11,20,48,0.12)] sm:p-4">
        {parts.map(([k, v], i) => (
          <div key={k} className={`rounded-lg px-4 py-3.5 ${i === 2 ? "bg-volt text-white" : "bg-white"}`}>
            <dt className={i === 2 ? "" : "text-steel"}>{k}</dt>
            <dd className="mt-0.5 text-lg font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function LiveVersion() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-[#1d2027]">
      <div className="flex items-center gap-3 bg-white/[0.07] px-4 py-3">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-white/25" />
          ))}
        </span>
        <span className="flex-1 truncate rounded-full bg-white/[0.08] px-4 py-1.5 text-base text-[#c6ccd5]">Latest build</span>
        <span className="flex items-center gap-2 font-semibold">
          <span className="size-2.5 rounded-full bg-volt motion-safe:animate-pulse" /> Live
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[3.5rem_minmax(0,1fr)] gap-4 p-4 sm:p-5">
        <div className="grid content-start gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-9 rounded-lg ${i ? "bg-white/[0.08]" : "bg-volt"}`} />
          ))}
        </div>
        <div className="grid content-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <span className="h-16 rounded-lg bg-white/[0.12]" />
            <span className="h-16 rounded-lg bg-white/[0.12]" />
          </div>
          <span className="flex min-h-16 items-center justify-center rounded-lg border border-dashed border-[#8fb0ff] px-3 py-2 text-center leading-snug">This bit’s still rough</span>
          <span className="h-9 rounded-lg bg-white/[0.08]" />
        </div>
      </div>
    </div>
  );
}

function Costs() {
  return (
    <div className="flex h-full flex-col justify-center rounded-xl bg-[#f7f8fa] p-5 text-[#050608] shadow-[0_18px_40px_rgba(11,20,48,0.2)] sm:p-8">
      <div className="flex justify-between gap-4 text-lg font-semibold">
        <span>Work so far</span>
        <span className="text-right">Agreed estimate</span>
      </div>
      <div className="relative mt-4 h-14 rounded-xl bg-[#dbe1eb]">
        <span className="absolute inset-y-0 left-0 w-[48%] rounded-xl bg-volt" />
        <span className="absolute -bottom-4 -top-2 left-[70%] w-1 -translate-x-1/2 rounded-full bg-[#050608]" />
      </div>
      <p className="ml-[70%] mt-6 w-44 -translate-x-1/2 rounded-xl bg-[#0b1430] px-4 py-3 text-center leading-snug text-white sm:w-60">If anything might change, you hear about it here</p>
    </div>
  );
}

const ways: { title: string; body: string; tone: string; text: string; art: ReactNode }[] = [
  { title: "One shared channel", body: "Questions get answered where everyone can see them.", tone: "blue lg:col-span-7", text: "text-silver", art: <Channel /> },
  { title: "A short written update", body: "What we did, what we learned and what we need from you.", tone: "bg-white lg:col-span-5", text: "text-silver", art: <Update /> },
  { title: "A live version, always", body: "You can open the current build whenever you like, rough edges included.", tone: "bg-[#0b0c10] text-white lg:col-span-5", text: "text-[#c6ccd5]", art: <LiveVersion /> },
  { title: "Costs in the open", body: "Estimates before work begins, and a warning well before anything changes.", tone: "brushed text-[#050608] [--color-silver:#c6ccd5] lg:col-span-7", text: "", art: <Costs /> },
];

/** Four habits, each shown as the thing the client would actually see. */
export function HowWeTalk() {
  return (
    <section className="day py-24 lg:py-36">
      <div className="gutter">
        <SplitReveal className="display max-w-[13ch] text-[clamp(2.3rem,5vw,6rem)]">How we talk while we work</SplitReveal>
        <Reveal className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {ways.map((w) => (
            <article key={w.title} className={`flex flex-col gap-8 rounded-2xl p-6 sm:p-8 xl:gap-10 xl:p-10 ${w.tone}`}>
              <div aria-hidden="true" className="flex-1">
                {w.art}
              </div>
              <div>
                <h3 className="display text-[clamp(1.5rem,2.2vw,2.5rem)] !leading-[1.05]">{w.title}</h3>
                <p className={`mt-4 max-w-lg text-lg leading-snug ${w.text}`}>{w.body}</p>
              </div>
            </article>
          ))}
        </Reveal>
        <p className="mt-5 text-base text-steel">The messages and figures shown are examples.</p>
      </div>
    </section>
  );
}
