"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { processSteps } from "@/lib/content";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const MorphField = dynamic(() => import("@/components/three/MorphField"), { ssr: false });

const LAST = processSteps.length - 1;
const SWEEP = 270;
const R = 47;
const point = (deg: number) => {
  const a = ((deg - 225) * Math.PI) / 180;
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
};
const start = point(0);
const end = point(SWEEP);
const ARC = `M${start.x.toFixed(3)} ${start.y.toFixed(3)}A${R} ${R} 0 1 1 ${end.x.toFixed(3)} ${end.y.toFixed(3)}`;

/** Scrolling winds a dial through four stages while the matter inside changes form. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tween = gsap.fromTo(
          "[data-dial]",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0, autoRound: false,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              onUpdate: (self) => setActive(Math.min(LAST, Math.floor(self.progress * processSteps.length))),
            },
          },
        );
        trigger.current = tween.scrollTrigger ?? null;
        return () => {
          trigger.current = null;
        };
      });
    },
    { scope: root },
  );

  const select = (i: number) => {
    const t = trigger.current;
    if (t) window.scrollTo({ top: t.start + (t.end - t.start) * ((i + 0.5) / processSteps.length), behavior: "smooth" });
    else setActive(i);
  };

  return (
    <section ref={root} id="process" className="relative motion-safe:h-[420vh]">
      <div className="sticky top-0 flex h-svh min-h-[660px] flex-col overflow-hidden lg:grid lg:grid-cols-2">
        <div className="gutter relative z-10 flex flex-col pt-20 lg:h-full lg:justify-between lg:py-20">
          <SplitReveal className="display type-lg max-w-[13ch]">From first call to finished work</SplitReveal>
          <ol className="hidden lg:block">
            {processSteps.map((step, i) => {
              const isActive = i === active;
              return (
                <li key={step.title}>
                  <button type="button" aria-current={isActive ? "step" : undefined} onClick={() => select(i)} className="block w-full text-left">
                    <span className={`display type-xl block py-1 transition-colors duration-500 ${isActive ? "text-frost" : "text-[#4b525e] hover:text-steel"}`}>{step.title}</span>
                    <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden">
                        <span className="block max-w-md pb-6 pt-3 text-lg text-silver">{step.body}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative min-h-0 grow">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[min(88vw,48svh)] -translate-x-1/2 -translate-y-1/2 lg:w-[min(46vw,84vh)]">
            <div className="absolute inset-[7%]">
              <MorphField active={active} />
            </div>
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
              <path d={ARC} fill="none" className="stroke-gunmetal" strokeWidth="0.5" />
              <path data-dial d={ARC} pathLength={1} strokeDasharray={1} fill="none" className="stroke-volt" strokeWidth="0.9" />
            </svg>
            <p aria-hidden="true" className="display absolute bottom-0 left-1/2 -translate-x-1/2 text-[clamp(2.5rem,5vw,5rem)] tabular-nums">
              {active + 1}
            </p>
          </div>
        </div>

        <div className="gutter pb-10 lg:hidden">
          <h3 aria-live="polite" className="display text-4xl">{processSteps[active].title}</h3>
          <p className="mt-3 min-h-28 max-w-md text-silver">{processSteps[active].body}</p>
          <div role="group" aria-label="Choose a stage" className="mt-4 flex gap-2">
            {processSteps.map((step, i) => (
              <button key={step.title} type="button" aria-label={step.title} aria-current={i === active ? "step" : undefined} onClick={() => select(i)} className="h-11 grow">
                <span className={`block h-0.5 transition-colors ${i <= active ? "bg-volt" : "bg-gunmetal"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
