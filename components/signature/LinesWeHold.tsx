import type { ReactNode } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Tick({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-volt text-white ${className}`}>
      <svg viewBox="0 0 24 24" className="size-4" {...stroke} strokeWidth={2.8}>
        <path d="M5 12.5 9.5 17 19 7.5" />
      </svg>
    </span>
  );
}

function Honest() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 text-lg leading-snug">
      <p className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-5 py-3.5 text-[#050608]">Are you a real person?</p>
      <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-volt px-5 py-3.5 text-white">No, I’m an AI assistant. Would you like to talk to someone?</p>
    </div>
  );
}

function PersonDecides() {
  const files = [
    ["A job", "M4 8h16v11H4zM9 8V5h6v3M4 13h16"],
    ["A home", "M4 11.5 12 5l8 6.5M6 10v9h12v-9M10 19v-5h4v5"],
    ["A treatment", "M12 5v14M5 12h14"],
  ];
  return (
    <div className="grid h-full content-center gap-3 sm:grid-cols-3">
      {files.map(([label, d]) => (
        <div key={label} className="flex items-center justify-between gap-2 rounded-xl bg-graphite p-3 sm:flex-col sm:items-start sm:gap-8 sm:p-5">
          <span className="flex items-center gap-2 whitespace-nowrap text-base font-semibold sm:gap-3 sm:text-lg sm:flex-col sm:items-start">
            <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-volt sm:size-7" {...stroke}>
              <path d={d} />
            </svg>
            {label}
          </span>
          <span className="rounded-lg bg-[#0b1430] px-2.5 py-2 sm:px-3.5 leading-tight text-white">A person decides</span>
        </div>
      ))}
    </div>
  );
}

function OwnUp() {
  return (
    <div className="grid h-full content-center gap-2 text-white">
      <span className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3.5">
        Invoice filed <Tick className="!bg-white/15" />
      </span>
      <div className="rounded-xl bg-white px-4 py-4 text-[#050608]">
        <p className="text-lg font-semibold leading-snug">Sent to the wrong address</p>
        <p className="mt-1 leading-snug text-[#414854]">You were told straight away</p>
      </div>
      <span className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3.5">
        Put right <Tick />
      </span>
    </div>
  );
}

function OpenLock() {
  return (
    <div className="grid h-full min-h-48 place-items-center">
      <svg viewBox="0 0 200 180" className="h-48 w-auto overflow-visible">
        <path d="M62 84V52a34 34 0 0 1 66-12" fill="none" stroke="#0b1430" strokeWidth="15" strokeLinecap="round" />
        <rect x="38" y="82" width="124" height="92" rx="16" fill="#0b1430" />
        <circle cx="100" cy="120" r="12" fill="#2f6bff" />
        <path d="M100 126v20" stroke="#2f6bff" strokeWidth="9" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function DataStays() {
  return (
    <div className="flex h-full flex-col justify-center gap-2">
      <div className="rounded-xl bg-white/10 p-4">
        <p className="text-lg font-semibold">Your data</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`h-6 rounded-md ${i % 3 ? "bg-white/20" : "bg-volt"}`} />
          ))}
        </div>
      </div>
      <span className="flex items-center gap-3 py-1">
        <span className="h-1 flex-1 rounded-full bg-white" />
        Stops here
        <span className="h-1 flex-1 rounded-full bg-white" />
      </span>
      <p className="rounded-xl border border-dashed border-white/30 px-4 py-3.5 text-[#c6ccd5]">Public models</p>
    </div>
  );
}

const lines: { title: string; tone: string; art: ReactNode }[] = [
  { title: "Pretend to be human", tone: "blue lg:col-span-5", art: <Honest /> },
  { title: "Decide who gets hired, housed or treated", tone: "bg-white lg:col-span-7", art: <PersonDecides /> },
  { title: "Hide a mistake", tone: "bg-[#0b0c10] text-white lg:col-span-4", art: <OwnUp /> },
  { title: "Lock you in", tone: "brushed text-[#050608] [--color-silver:#c6ccd5] lg:col-span-4", art: <OpenLock /> },
  { title: "Use your data to train public models", tone: "blue lg:col-span-4", art: <DataStays /> },
];

/** Five refusals. Each card names what we won't build and draws what happens instead. */
export function LinesWeHold() {
  return (
    <section className="day py-24 lg:py-36">
      <div className="gutter">
        <SplitReveal className="display max-w-[15ch] text-[clamp(2.2rem,5vw,6rem)]">Things we won’t build a system to do</SplitReveal>
        <Reveal as="ul" className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {lines.map((l) => (
            <li key={l.title} className={`flex flex-col gap-8 rounded-2xl p-6 sm:p-8 lg:p-6 xl:gap-10 xl:p-10 ${l.tone}`}>
              <div aria-hidden="true" className="flex-1">
                {l.art}
              </div>
              <h3 className="flex items-start gap-4">
                <svg viewBox="0 0 24 24" className="mt-[0.1em] size-7 shrink-0 xl:size-9" {...stroke} strokeWidth={2.4} aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="m5.5 5.5 13 13" />
                </svg>
                <span className="display text-balance text-[clamp(1.4rem,2vw,2.3rem)] !leading-[1.08]">{l.title}</span>
              </h3>
            </li>
          ))}
        </Reveal>
        <p className="mt-5 text-base text-steel">Each picture shows an example of what happens instead.</p>
      </div>
    </section>
  );
}
