"use client";

import { useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { TaskChart } from "@/components/ui/TaskChart";
import { sample } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const VIEWS = ["Overview", "Runs", "Approvals"] as const;
type View = (typeof VIEWS)[number];

const pill = (on: boolean) => `whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors ${on ? "bg-frost text-void" : "text-silver hover:text-frost"}`;

function Overview() {
  const [days, setDays] = useState(14);
  const max = Math.max(...sample.agents.map((a) => a.value));

  return (
    <div className="grid gap-10 xl:grid-cols-[1.7fr_1fr] xl:gap-12">
      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h4 className="font-semibold">Tasks per day</h4>
          <div role="group" aria-label="Date range" className="flex">
            {[7, 14].map((d) => (
              <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)} className={pill(days === d)}>
                {d} days
              </button>
            ))}
          </div>
        </div>
        <TaskChart points={sample.daily.slice(-days)} />
      </div>
      <div>
        <h4 className="mb-6 font-semibold leading-8">Tasks by agent</h4>
        <ul className="flex flex-col gap-5">
          {sample.agents.map((a) => (
            <li key={a.name}>
              <span className="flex justify-between text-silver">
                {a.name}
                <span className="tabular-nums text-frost">{a.value.toLocaleString("en-GB")}</span>
              </span>
              <span aria-hidden="true" className="mt-2 block h-2.5">
                <span className="block h-full rounded-r bg-[#3b73ff]" style={{ width: `${(a.value / max) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StateIcon({ state }: { state: string }) {
  if (state === "Running") return <span aria-hidden="true" className="size-4 rounded-full border-2 border-gunmetal border-t-volt motion-safe:animate-spin" />;
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      {state === "Done" ? (
        <path d="m2.5 8.5 3.5 3.5 7.5-8" fill="none" stroke="#8c95a3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <circle cx="8" cy="8" r="7.5" className="fill-ultra" />
          <path d="M8 4v5m0 2.4v.1" stroke="#050608" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function Runs() {
  const [filter, setFilter] = useState("All");
  const rows = sample.runs.filter((r) => filter === "All" || r.agent === filter);
  return (
    <div>
      <div role="group" aria-label="Filter by agent" className="mb-4 flex flex-wrap">
        {["All", ...sample.agents.map((a) => a.name)].map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={pill(filter === name)}>
            {name}
          </button>
        ))}
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.task} className="grid items-center gap-x-6 gap-y-1 border-t border-gunmetal py-3.5 sm:grid-cols-[1fr_7rem_7.5rem]">
            <span>{r.task}</span>
            <span className="text-steel max-sm:hidden">{r.agent}</span>
            <span className="flex items-center gap-2.5 text-sm text-silver">
              <StateIcon state={r.state} />
              {r.state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Approvals() {
  const [decided, setDecided] = useState<Record<string, string>>({});
  return (
    <ul>
      {sample.approvals.map((item) => (
        <li key={item.title} className="grid items-center gap-x-8 gap-y-4 border-b border-gunmetal py-5 first:pt-0 last:border-0 sm:grid-cols-[1fr_auto]">
          <div>
            <h4 className="text-lg font-semibold">{item.title}</h4>
            <p className="mt-0.5 text-silver">{item.why}</p>
          </div>
          <div aria-live="polite" className="flex min-h-11 items-center gap-2">
            {decided[item.title] ? (
              <p className="text-silver">
                {decided[item.title]}.{" "}
                <button type="button" onClick={() => setDecided((d) => ({ ...d, [item.title]: "" }))} className="text-frost underline underline-offset-4">
                  Undo
                </button>
              </p>
            ) : (
              <>
                <button type="button" onClick={() => setDecided((d) => ({ ...d, [item.title]: "Approved" }))} className="rounded-full bg-volt px-5 py-2.5 text-white transition-colors hover:bg-frost hover:text-void">
                  Approve
                </button>
                <button type="button" onClick={() => setDecided((d) => ({ ...d, [item.title]: "Declined" }))} className="rounded-full px-4 py-2.5 text-silver transition-colors hover:text-frost">
                  Decline
                </button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A working interface that tips upright, like a screen being raised, on scroll. */
export function Product() {
  const root = useRef<HTMLElement>(null);
  const [view, setView] = useState<View>("Overview");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-screen]",
          { rotateX: 48, scale: 0.86, y: 60 },
          { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: "[data-screen-wrap]", start: "top 95%", end: "top 22%", scrub: 0.5 } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="product" className="relative overflow-hidden pb-28 lg:pb-44">
      <div className="gutter flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SplitReveal className="display type-xl max-w-[12ch]">See everything. Approve what matters.</SplitReveal>
        <p className="max-w-sm text-lg text-silver lg:pb-2">One place to watch your agents work, and step in when they need you. Go on, press the buttons.</p>
      </div>
      <div data-screen-wrap className="mt-14 px-2 [perspective:1600px] sm:px-[clamp(1.25rem,3.4vw,4rem)] lg:mt-20">
        <div data-screen className="origin-bottom rounded-2xl bg-linear-to-b from-silver via-steel/60 to-gunmetal p-px shadow-[0_-30px_140px_-50px_var(--color-volt)]">
          <div className="grid overflow-hidden rounded-[calc(1rem-1px)] bg-graphite lg:grid-cols-[13rem_1fr]">
            <div className="flex items-center justify-between gap-4 border-gunmetal bg-void/60 p-4 max-lg:border-b lg:flex-col lg:items-start lg:justify-start lg:gap-9 lg:border-r lg:p-6">
              <Logo className="!text-base max-sm:hidden" />
              <div role="group" aria-label="Product view" className="flex lg:w-full lg:flex-col lg:gap-1">
                {VIEWS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={`rounded-lg px-3 py-2 text-left transition-colors ${view === v ? "bg-gunmetal text-frost" : "text-steel hover:text-frost"}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="min-h-[27rem] p-5 sm:p-8">
              <div className="mb-8 flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-semibold tracking-tight">{view}</h3>
                <span className="text-sm text-steel">Sample data</span>
              </div>
              {view === "Overview" && <Overview />}
              {view === "Runs" && <Runs />}
              {view === "Approvals" && <Approvals />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
