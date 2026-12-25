"use client";

import { useRef, useState } from "react";
import { Shot } from "@/components/page/Shot";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { images } from "@/lib/images";

const names = ["Discovery", "Strategy", "Development", "Deployment", "Optimization"];

function Facts({ you, out, stop, className = "" }: { you: string; out: string; stop: string; className?: string }) {
  return (
    <dl className={`grid gap-6 ${className}`}>
      {[
        ["We need from you", you],
        ["You end up with", out],
        ["We’d stop if", stop],
      ].map(([dt, dd]) => (
        <div key={dt} className="border-t border-current/30 pt-3">
          <dt className="font-semibold">{dt}</dt>
          <dd className="mt-1.5 text-lg leading-snug">{dd}</dd>
        </div>
      ))}
    </dl>
  );
}

const Numeral = ({ n, className = "" }: { n: number; className?: string }) => (
  <span data-numeral aria-hidden="true" className={`display block select-none tabular-nums !leading-[0.72] ${className}`}>
    {n}
  </span>
);

const ideas = ["Answer every email with AI", "Predict next year’s sales", "Replace the phone system", "Sort Monday’s inbox before nine"];
const code = ["test(\"refund over the limit waits for a person\", async () => {", "  const run = await agent.handle(case_118);", "  expect(run.sent).toBe(false);", "  expect(run.askedFor).toBe(\"approval\");", "});"];
const checks = ["Simple refund", "Missing order number", "Angry customer", "Hidden instruction in a PDF", "Refund over the limit"];
const loop = ["Notice", "Adjust", "Check"];
const DOTS = 84;

/** Five phases, five rooms. One line runs through all of them and shows how far you’ve come. */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const phases = gsap.utils.toArray<HTMLElement>("[data-phase]");
      phases.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setActive(i), onLeaveBack: () => !i && setActive(-1), onLeave: () => i === phases.length - 1 && setActive(-1) }));

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom 55%", scrub: 0.3 } });
        phases.forEach((el) => {
          const q = (name: string) => Array.from(el.querySelectorAll(name));
          if (q("[data-line]").length) gsap.fromTo(q("[data-line]"), { clipPath: "inset(0% -5% 100% -5%)" }, { clipPath: "inset(0% -5% 0% -5%)", ease: "none", scrollTrigger: { trigger: el, start: "top 55%", end: "bottom 55%", scrub: 0.3 } });
          gsap.fromTo(q("[data-numeral]"), { yPercent: 26 }, { yPercent: -18, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
          if (q("[data-picture]").length) gsap.fromTo(q("[data-picture]"), { scale: 1.16, yPercent: -5 }, { scale: 1.02, yPercent: 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.fromTo("[data-cross]", { backgroundSize: "0% 0.09em" }, { backgroundSize: "100% 0.09em", stagger: 0.5, ease: "none", scrollTrigger: { trigger: "[data-ideas]", start: "top 68%", end: "bottom 50%", scrub: 0.5 } });
        gsap.from("[data-tick]", { opacity: 0.12, x: -16, stagger: 0.4, ease: "none", scrollTrigger: { trigger: "[data-tests]", start: "top 78%", end: "bottom 58%", scrub: 0.4 } });
        gsap.fromTo("[data-dot]", { scale: 0.22, opacity: 0.45 }, { scale: 1, opacity: 1, stagger: { each: 0.08, from: "center", grid: "auto" }, ease: "none", scrollTrigger: { trigger: "[data-dots]", start: "top 62%", end: "bottom 55%", scrub: 0.4 } });
        gsap.to("[data-ring]", { rotation: -240, transformOrigin: "50% 50%", ease: "none", scrollTrigger: { trigger: "[data-ring]", start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  const go = (i: number) => document.getElementById(`phase-${i + 1}`)?.scrollIntoView({ behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "auto" });

  /** Each room hands the line to the next at the same place it received it. */
  const line = (d: string, colour: string) => (
    <svg data-line viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
      <path d="M1.6 0V100" fill="none" stroke={colour} strokeWidth="4" vectorEffect="non-scaling-stroke" className="lg:hidden" />
      <path d={d} className="max-lg:hidden" fill="none" stroke={colour} strokeWidth="5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  const photo = (n: 1 | 2 | 3 | 4 | 5) => !!images[`process${n}`];

  return (
    <div ref={root}>
      <article data-phase id="phase-1" className="relative overflow-hidden bg-graphite">
        {line("M50 0V92C50 97 98.2 95 98.2 100", "#2f6bff")}
        <div className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className={`relative overflow-hidden bg-[#0a0c11] lg:h-auto ${photo(1) ? "h-[64svh]" : "h-[44svh]"}`}>
            <div data-picture className="absolute inset-0">
              <Shot name="process1" form="question" sizes="(min-width: 1024px) 90vw, 180vw" />
            </div>
            <Numeral n={1} className="absolute bottom-0 left-[3.4vw] text-[clamp(11rem,34vw,44rem)] text-white mix-blend-overlay" />
          </div>
          <div className="gutter flex flex-col justify-center py-16 lg:min-h-[118svh] lg:pl-[16vw]">
            <h2 className="display text-[clamp(2.3rem,4.6vw,5.8rem)]">Discovery</h2>
            <p className="mt-6 max-w-lg text-xl leading-snug text-silver">We start with the people who do the task today. We watch, ask awkward questions and write down what really happens, including the bits nobody mentions in meetings.</p>
            <Facts className="mt-12 max-w-lg" you="An hour with whoever knows the task best, and a few real examples." out="A plain account of how the work gets done now, agreed by the people who do it." stop="The task turns out to be rare, or a small change to a form would fix it." />
          </div>
        </div>
      </article>

      <article data-phase id="phase-2" className="day relative overflow-hidden py-24 lg:py-40">
        {line("M98.2 0V93C98.2 98 50 95 50 100", "#2f6bff")}
        <Numeral n={2} className="absolute -right-[2vw] top-[12%] text-[clamp(12rem,46vw,60rem)] text-[#dfe4eb]" />
        <div className="gutter relative">
          <h2 className="display text-[clamp(2.3rem,5.6vw,7.0rem)]">Strategy</h2>
          <p className="mt-6 max-w-xl text-xl leading-snug text-silver lg:text-2xl">Every idea goes on the table, and most come off it. We weigh each one by its value, its effort and what could go wrong, then choose the one worth doing first.</p>
          <ul data-ideas className="mt-16 lg:ml-[8vw] lg:mt-28">
            {ideas.map((idea, i) => (
              <li key={idea} className={`display py-2 text-[clamp(1.8rem,5vw,6.2rem)] lg:py-3 ${i < ideas.length - 1 ? "text-steel" : "text-volt"}`}>
                {i < ideas.length - 1 ? (
                  <span data-cross className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_0.09em] bg-[position:0_58%] bg-no-repeat">
                    {idea}
                  </span>
                ) : (
                  idea
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-steel lg:ml-[8vw]">An example shortlist</p>
          <Facts className="mt-16 lg:ml-[8vw] lg:mt-28 lg:grid-cols-3 lg:gap-[3vw]" you="Someone who can say yes, and the numbers behind the task." out="A one-page plan: the task, what better looks like and how we’ll measure it." stop="The benefit is smaller than the cost of getting there." />
        </div>
        {photo(2) && (
          <div className="relative mt-24 h-[60svh] overflow-hidden lg:ml-[30vw] lg:mt-36 lg:h-[88svh]">
            <div data-picture className="absolute inset-0">
              <Shot name="process2" />
            </div>
          </div>
        )}
      </article>

      <article data-phase id="phase-3" className="relative overflow-hidden bg-void">
        {photo(3) && (
          <div className="relative h-[60svh] overflow-hidden lg:h-svh">
            <div data-picture className="absolute inset-0">
              <Shot name="process3" />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-void to-transparent" />
          </div>
        )}
        {line("M50 0V94C50 98 1.8 96 1.8 100", "#2f6bff")}
        <div className={`gutter relative ${photo(3) ? "-mt-[14vw]" : "pt-24 lg:pt-40"} pb-24 lg:pb-40`}>
          <div className="flex items-end gap-[3vw]">
            <Numeral n={3} className="text-[clamp(7rem,21vw,28rem)] text-volt max-lg:hidden" />
            <h2 className="display bg-void text-[clamp(2.3rem,5.6vw,7.0rem)] lg:pb-4">Development</h2>
          </div>
          <div className="mt-14 grid gap-14 bg-void max-lg:grid-cols-[minmax(0,1fr)] lg:mt-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw]">
            <div data-tests className="border border-gunmetal bg-graphite p-5 lg:p-10">
              <p className="flex justify-between text-steel">
                <span>agent.test.ts</span>
                <span>Example</span>
              </p>
              <pre tabIndex={0} className="mt-5 overflow-x-auto font-mono text-sm leading-relaxed text-silver focus-visible:outline-volt lg:text-lg">{code.join("\n")}</pre>
              <ul className="mt-8 border-t border-gunmetal pt-4">
                {checks.map((c) => (
                  <li key={c} data-tick className="flex items-center gap-4 py-2 text-lg lg:text-2xl">
                    <svg viewBox="0 0 20 20" className="size-5 shrink-0" aria-hidden="true">
                      <path d="m3 10.5 5 5L17.5 5" fill="none" stroke="var(--color-volt)" strokeWidth="3" />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xl leading-snug text-silver lg:text-2xl">We build the smallest version that could be useful and try it on work your team has already finished. Its answers sit next to theirs, so you can judge for yourself.</p>
              <Facts className="mt-12" you="Past examples, safely shared, and someone to mark the results." out="A working version and an honest report of where it did well and where it didn’t." stop="It isn’t accurate enough to help, or checking it takes longer than doing it." />
            </div>
          </div>
        </div>
      </article>

      <article data-phase id="phase-4" className="blue relative overflow-hidden">
        {line("M1.8 0V93C1.8 98 50 95 50 100", "#2f6bff")}
        <div className="gutter relative pt-24 lg:pt-36">
          <div className="lg:flex lg:flex-row-reverse lg:items-start lg:justify-between">
            <Numeral n={4} className="text-[clamp(9rem,28vw,36rem)]" />
            <div className="max-lg:mt-10 lg:pl-[12vw]">
              <h2 className="display text-[clamp(2.3rem,5vw,6.3rem)]">Deployment</h2>
              <p className="mt-6 max-w-xl text-xl leading-snug lg:text-2xl">A few people use it first, with every action checked. We watch closely, fix what surprises us and widen the circle when they say it’s ready.</p>
            </div>
          </div>
        </div>
        <div data-dots aria-hidden="true" className="gutter relative mt-16 grid grid-cols-12 gap-[1.6vw] lg:mt-28 lg:grid-cols-[repeat(21,minmax(0,1fr))]">
          {Array.from({ length: DOTS }, (_, i) => (
            <span key={i} data-dot className="aspect-square bg-[#6f9aff] [clip-path:polygon(50%_0,95%_25%,95%_75%,50%_100%,5%_75%,5%_25%)]" />
          ))}
        </div>
        {photo(4) && (
          <div className="relative mt-20 h-[60svh] overflow-hidden lg:mt-28 lg:mr-[24vw] lg:h-[84svh]">
            <div data-picture className="absolute inset-0">
              <Shot name="process4" />
            </div>
          </div>
        )}
        <div className="gutter relative py-20 lg:py-32">
          <Facts className="lg:grid-cols-3 lg:gap-[3vw]" you="A small group of willing early users, and someone from IT for access." out="A live system with limits, records and an off switch, plus training for the people around it." stop="The early users would rather go back. That’s worth listening to." />
        </div>
      </article>

      <article data-phase id="phase-5" className="brushed relative overflow-hidden text-[#050608]">
        {photo(5) && (
          <div className="relative h-[60svh] overflow-hidden lg:h-[90svh]">
            <div data-picture className="absolute inset-0">
              <Shot name="process5" />
            </div>
          </div>
        )}
        <div className="gutter relative grid items-center gap-14 py-24 lg:grid-cols-2 lg:gap-[5vw] lg:py-40">
          <div className="relative">
            <svg viewBox="0 0 600 600" className="w-full overflow-visible" aria-hidden="true">
              <g data-ring>
                <circle cx="300" cy="300" r="248" fill="none" stroke="#2f6bff" strokeWidth="5" />
                <defs>
                  <path id="ring" d="M300 300m-262 0a262 262 0 1 1 524 0a262 262 0 1 1-524 0" />
                </defs>
                {loop.map((w, i) => (
                  <g key={w} transform={`rotate(${i * 120} 300 300)`}>
                    <path d="M300 34l15 26h-30z" transform="rotate(90 300 52)" fill="#2f6bff" />
                    <text className="display" fontSize="62" fill="#050608" textAnchor="middle" x="300" y="132">
                      {w}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
            <Numeral n={5} className="absolute left-1/2 top-1/2 -translate-x-1/2 text-[clamp(7rem,16vw,21rem)] [margin-top:-0.36em]" />
          </div>
          <div>
            <h2 className="display text-[clamp(2.3rem,4.6vw,5.8rem)]">Optimization</h2>
            <p className="mt-6 max-w-lg text-xl leading-snug lg:text-2xl">Work changes, and so do models. We study the mistakes, tune what needs tuning and tell you when a cheaper or better option appears.</p>
            <Facts className="mt-12 max-w-lg" you="A regular check-in, and the freedom to complain." out="Steady improvement, and a list of what might be worth handing over next." stop="You’d like to run it yourselves. We’ll hand everything over properly." />
          </div>
        </div>
      </article>

      <nav aria-label="Phases" inert={active < 0} className={`fixed inset-x-0 bottom-0 z-30 bg-[#050608] text-white transition-transform duration-700 ease-out-expo ${active < 0 ? "translate-y-full" : ""}`}>
        <div className="relative flex">
          <span className="absolute inset-x-0 top-0 h-1 bg-[#343a45]" />
          <span data-bar className="absolute inset-x-0 top-0 h-1 origin-left bg-[#2f6bff] motion-reduce:hidden" />
          {names.map((n, i) => (
            <button key={n} type="button" aria-current={i === active ? "step" : undefined} onClick={() => go(i)} className={`flex-1 px-1 pb-4 pt-5 text-center transition-colors focus-visible:-outline-offset-4 lg:text-left lg:first:pl-[3.4vw] ${i === active ? "text-white" : "text-[#8c95a3] hover:text-white"}`}>
              <span className="font-semibold lg:mr-3">{i + 1}</span>
              <span className="max-lg:sr-only">{n}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
