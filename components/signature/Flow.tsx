"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export type FlowNode = { x: number; y: number; label: string; note: string };
type Props = { title: string; nodes: FlowNode[]; links: [number, number][]; ground?: string };

const W = 1000;
const H = 420;

/** A working diagram: lines draw in, messages travel along them and every stop explains itself. */
export function Flow({ title, nodes, links, ground = "" }: Props) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const path = ([a, b]: [number, number]) => {
    const [p, q] = [nodes[a], nodes[b]];
    const [x1, y1, x2, y2] = [p.x * 10, p.y * 4.2, q.x * 10, q.y * 4.2];
    const mid = (x1 + x2) / 2;
    return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-wire]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.12, ease: "none", autoRound: false, scrollTrigger: { trigger: root.current, start: "top 60%", end: "top 5%", scrub: 0.5 } } as gsap.TweenVars);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`py-24 lg:py-36 ${ground}`}>
      <div className="gutter">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[5vw]">
          <h2 className="display type-xl max-w-[13ch]">{title}</h2>
          <div aria-live="polite" className="max-lg:hidden lg:min-h-48 lg:self-end">
            <h3 className="display type-md">{nodes[active].label}</h3>
            <p className="mt-3 max-w-md text-xl leading-snug text-silver">{nodes[active].note}</p>
          </div>
        </div>
        <div className="relative mt-16 hidden aspect-[1000/420] lg:block">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            {links.map((l) => {
              const on = l.includes(active);
              return <path key={l.join()} data-wire pathLength={1} strokeDasharray={1} d={path(l)} fill="none" strokeWidth={on ? 3 : 1.4} className={`transition-[stroke] duration-500 ${on ? "stroke-volt" : "stroke-steel/60"}`} />;
            })}
            <g className="motion-reduce:hidden">
              {links.map((l, i) => (
                <circle key={l.join()} r="4.5" className="fill-frost">
                  <animateMotion dur={`${3 + (i % 3) * 0.7}s`} begin={`${-i * 0.63}s`} repeatCount="indefinite" path={path(l)} />
                </circle>
              ))}
            </g>
          </svg>
          {nodes.map((n, i) => (
            <button
              key={n.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border-2 px-6 py-4 text-xl font-semibold tracking-tight transition-colors duration-300 ${i === active ? "border-volt bg-volt text-white" : "border-steel bg-void hover:border-frost"}`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {n.label}
            </button>
          ))}
        </div>
        <ol className="mt-12 border-l-2 border-volt lg:hidden">
          {nodes.map((n) => (
            <li key={n.label} className="relative pb-9 pl-7 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[0.5rem] top-2 size-3.5 bg-volt" />
              <h3 className="display type-md">{n.label}</h3>
              <p className="mt-2 text-lg text-silver">{n.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
