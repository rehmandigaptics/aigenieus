"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Point = { day: number; value: number };

const W = 640;
const H = 220;
const TOP = 400;

/** Single-series line with a crosshair readout and a table alternative. */
export function TaskChart({ points }: { points: Point[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const x = (i: number) => (i / (points.length - 1)) * W;
  const y = (v: number) => H - (v / TOP) * H;
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join("");
  const current = hover === null ? null : points[hover];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .fromTo("[data-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 1.8, ease: "power2.inOut" })
          .from("[data-fill]", { opacity: 0, duration: 0.8 }, 1);
      });
    },
    { scope: root, dependencies: [points.length], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <div className="flex gap-3">
        <div aria-hidden="true" className="flex w-8 flex-col justify-between text-right text-xs leading-none text-steel">
          <span>400</span>
          <span>200</span>
          <span>0</span>
        </div>
        <div
          className="relative h-40 grow touch-pan-y sm:h-52"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setHover(Math.max(0, Math.min(points.length - 1, Math.round(((e.clientX - r.left) / r.width) * (points.length - 1)))));
          }}
          onPointerLeave={() => setHover(null)}
        >
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="size-full overflow-visible" aria-hidden="true">
            {[0, H / 2, H].map((g) => (
              <path key={g} d={`M0 ${g}H${W}`} className="stroke-gunmetal" vectorEffect="non-scaling-stroke" />
            ))}
            <path data-fill d={`${line}L${W} ${H}L0 ${H}Z`} className="fill-volt/12" />
            <path data-line d={line} pathLength={1} strokeDasharray={1} fill="none" stroke="#3b73ff" strokeWidth="2.6" strokeLinejoin="round" />
          </svg>
          {current && hover !== null && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-steel" style={{ left: `${(hover / (points.length - 1)) * 100}%` }}>
              <span className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-graphite bg-[#3b73ff]" style={{ top: `${(y(current.value) / H) * 100}%` }} />
              <span className={`absolute top-0 whitespace-nowrap rounded-md bg-frost px-2.5 py-1.5 text-sm text-void ${hover > points.length / 2 ? "right-3" : "left-3"}`}>
                Day {current.day}: <strong>{current.value}</strong> tasks
              </span>
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="ml-11 mt-2 flex justify-between text-xs text-steel">
        <span>Day {points[0].day}</span>
        <span>Day {points[points.length - 1].day}</span>
      </div>
      <table className="sr-only">
        <caption>Sample tasks completed per day</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Tasks</th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.day}>
              <td>{p.day}</td>
              <td>{p.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
