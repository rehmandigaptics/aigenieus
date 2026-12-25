"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { agents, type Scenario } from "@/lib/content";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** Horizontal centre of each figure in the photograph, as a share of its width. */
const FIGURES = [14.6, 49.6, 83.4];

/** Plays one request from question, through each task, to a typed reply. */
function Run({ scenario, tone }: { scenario: Scenario; tone: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const reply = SplitText.create("[data-reply]", { type: "words" });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
        tl.from("[data-ask]", { autoAlpha: 0, y: 20, duration: 0.6, ease: "expo.out" });
        gsap.utils.toArray<HTMLElement>("[data-task]").forEach((task) => {
          tl.from(task, { autoAlpha: 0, x: -12, duration: 0.35 }, ">0.1")
            .from(task.querySelector("[data-bar]"), { scaleX: 0, duration: 0.75, ease: "power2.inOut" }, "<0.1")
            .from(task.querySelector("[data-tick]"), { scale: 0, duration: 0.3, ease: "back.out(3)" }, ">-0.1");
        });
        tl.from(reply.words, { autoAlpha: 0, duration: 0.05, stagger: 0.045 }, ">0.2");
        return () => reply.revert();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-[25rem] flex-col gap-6 py-6">
      <p data-ask className="max-w-[30ch] self-end rounded-xl rounded-br-sm bg-gunmetal px-4 py-3">
        {scenario.prompt}
      </p>
      <ol className="flex flex-col gap-3.5">
        {scenario.tasks.map((task) => (
          <li key={task} data-task>
            <span className="flex items-center justify-between gap-4 text-silver">
              {task}
              <svg data-tick viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden="true">
                <path d="m3 10.5 4.5 4.5L17 5.5" fill="none" stroke={tone} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span aria-hidden="true" className="mt-2 block h-px bg-gunmetal">
              <span data-bar className="block h-px origin-left" style={{ backgroundColor: tone }} />
            </span>
          </li>
        ))}
      </ol>
      <p data-reply className="text-lg leading-snug">
        {scenario.reply}
      </p>
    </div>
  );
}

export function Agents() {
  const [active, setActive] = useState(0);
  const [choice, setChoice] = useState(0);
  const agent = agents[active];

  return (
    <section id="agents" className="relative overflow-hidden lg:min-h-[max(100vh,860px)]">
      <div className="relative h-[118vw] max-h-[620px] overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
        <div
          className="absolute left-0 top-0 aspect-video h-full transition-transform duration-[1600ms] ease-out-expo [--at:50vw] [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:transition-none lg:[--at:41vw]"
          style={{ transform: `translateX(calc(var(--at) - ${FIGURES[active]}%))` }}
        >
          <Image
            src="/images/volt-agents-trio.webp"
            alt="Three glass figures filled with blue, white and violet light"
            fill
            sizes="(min-width: 1024px) 1700px, 230vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-void to-transparent lg:h-1/2" />
        <div className="absolute inset-x-0 top-0 hidden h-1/5 bg-linear-to-b from-void to-transparent lg:block" />
      </div>

      <div className="gutter relative grid gap-10 pb-24 lg:min-h-[max(100vh,860px)] lg:grid-cols-[1fr_minmax(0,31rem)] lg:gap-16 lg:py-24">
        <div className="flex flex-col justify-between gap-8">
          <SplitReveal className="display type-xl max-w-[9ch] max-lg:mt-8">Meet your new colleagues</SplitReveal>
          <div>
            <div role="group" aria-label="Choose an agent" className="flex flex-wrap gap-x-7 gap-y-1">
              {agents.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => {
                    setActive(i);
                    setChoice(0);
                  }}
                  className={`display type-md py-2 transition-colors duration-300 max-sm:!text-[1.15rem] ${i === active ? "" : "text-silver hover:text-frost"}`}
                  style={i === active ? { color: item.tone } : undefined}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <p className="mt-3 max-w-md text-silver lg:min-h-20">{agent.job}</p>
          </div>
        </div>

        <div className="self-center rounded-xl bg-graphite p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_40px_90px_-30px_#000] sm:p-7">
          <div className="flex items-center justify-between gap-4 border-b border-gunmetal pb-4">
            <span className="font-semibold">{agent.name}</span>
            <span className="text-sm text-steel">Simulated demo</span>
          </div>
          <Run key={`${active}-${choice}`} scenario={agent.scenarios[choice]} tone={agent.tone} />
          <div className="border-t border-gunmetal pt-5">
            <p className="text-sm text-steel">Try asking</p>
            <div className="mt-3 flex flex-col items-start gap-2">
              {agent.scenarios.map((s, i) => (
                <button
                  key={s.prompt}
                  type="button"
                  aria-pressed={i === choice}
                  onClick={() => setChoice(i)}
                  className={`rounded-full border px-4 py-2 text-left leading-snug transition-colors duration-300 ${
                    i === choice ? "border-volt bg-volt/15" : "border-gunmetal text-silver hover:border-steel hover:text-frost"
                  }`}
                >
                  {s.prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
