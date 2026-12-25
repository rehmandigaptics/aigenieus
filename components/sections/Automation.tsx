"use client";

import { useRef, useState } from "react";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { workflow } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Layout = { width: number; height: number; at: [number, number][]; vertical: boolean };

const WIDE: Layout = { width: 1200, height: 440, vertical: false, at: [[70, 220], [285, 220], [500, 220], [790, 60], [790, 220], [790, 380], [1125, 220]] };
const TALL: Layout = { width: 340, height: 640, vertical: true, at: [[170, 36], [170, 148], [170, 260], [54, 440], [170, 440], [286, 440], [170, 604]] };

const LINKS = [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5], [3, 6], [4, 6], [5, 6]];

function curve({ at, vertical }: Layout, [a, b]: number[]) {
  const [x1, y1] = at[a];
  const [x2, y2] = at[b];
  if (vertical) {
    const m = (y1 + y2) / 2;
    return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
  }
  const m = (x1 + x2) / 2;
  return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
}

type GraphProps = { layout: Layout; active: number; onSelect: (i: number) => void; className: string };

function Graph({ layout, active, onSelect, className }: GraphProps) {
  return (
    <div data-graph className={`relative ${className}`} style={{ aspectRatio: `${layout.width} / ${layout.height}` }}>
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        {LINKS.map((link, i) => {
          const d = curve(layout, link);
          const lit = link.includes(active);
          return (
            <g key={d}>
              <path d={d} fill="none" className="stroke-gunmetal" strokeWidth="2" />
              <path data-wire d={d} pathLength={1} fill="none" strokeDasharray="1" strokeWidth={lit ? 3 : 1.5} className={`transition-[stroke,stroke-width] duration-500 ${lit ? "stroke-volt" : "stroke-steel/60"}`} />
              <circle r="4.5" className="fill-frost motion-reduce:hidden">
                <animateMotion dur={`${2.4 + (i % 3) * 0.7}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
              </circle>
            </g>
          );
        })}
      </svg>
      {workflow.map((node, i) => {
        const isActive = i === active;
        return (
          <button
            key={node.id}
            type="button"
            data-node
            aria-pressed={isActive}
            onClick={() => onSelect(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && onSelect(i)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-5 py-2.5 font-semibold transition-colors duration-300 lg:px-8 lg:py-4 lg:text-xl ${
              isActive ? "border-volt bg-volt text-white" : "border-steel/50 bg-graphite hover:border-frost"
            }`}
            style={{ left: `${(layout.at[i][0] / layout.width) * 100}%`, top: `${(layout.at[i][1] / layout.height) * 100}%` }}
          >
            {node.label}
          </button>
        );
      })}
    </div>
  );
}

/** One invoice's route through the system, drawn as live wiring. */
export function Automation() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-graph]").forEach((graph) => {
          gsap
            .timeline({ scrollTrigger: { trigger: graph, start: "top 82%", end: "center 55%", scrub: 0.6 } })
            .fromTo(graph.querySelectorAll("[data-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, stagger: 0.12, duration: 0.5, ease: "none" }, 0)
            .from(graph.querySelectorAll("[data-node]"), { opacity: 0, stagger: 0.13, duration: 0.25 }, 0);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="automation" className="overflow-hidden pb-28 lg:pb-44">
      <div className="relative">
        <ParallaxImage
          src="/images/volt-automation-rails.webp"
          alt="Glowing blue spheres travelling along steel and glass rails"
          sizes="(min-width: 768px) 105vw, 230vw"
          className="h-[34rem] [mask-image:linear-gradient(transparent,#000_28%,#000_55%,transparent)] lg:h-[46rem]"
        />
        <div className="gutter absolute inset-x-0 bottom-0">
          <SplitReveal className="display type-xl max-w-[14ch]">Work that finds its own way</SplitReveal>
        </div>
      </div>
      <div className="gutter mt-14 lg:mt-24">
        <Graph layout={WIDE} active={active} onSelect={setActive} className="hidden lg:block" />
        <Graph layout={TALL} active={active} onSelect={setActive} className="mx-auto max-w-md lg:hidden" />
        <div aria-live="polite" className="mt-12 flex flex-col gap-2 lg:mt-16 lg:flex-row lg:items-baseline lg:gap-10">
          <h3 className="display type-lg lg:w-[4.6em]">{workflow[active].label}</h3>
          <p className="min-h-20 max-w-xl text-lg text-silver lg:min-h-0 lg:text-xl">{workflow[active].detail}</p>
        </div>
      </div>
    </section>
  );
}
