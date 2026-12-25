"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_OK } from "@/lib/gsap";

const facts = [
  { fact: "Recycled shell", words: "made from recycled cloth" },
  { fact: "Taped seams", words: "sealed at every seam" },
  { fact: "Packs into its own pocket", words: "folds into its own pocket" },
  { fact: "Navy or slate", words: "comes in navy or slate" },
];
const joins = ["It’s ", ", ", ", ", " and "];
const COLUMNS = [4, 9, 12, 12, 9, 4];

type Node = { x: number; y: number; heat: number };

/** Follows each phrase of a draft back through the network to the fact behind it. */
export function WordNetwork() {
  const host = useRef<HTMLDivElement>(null);
  const chosen = useRef(0);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    chosen.current = active;
  }, [active]);

  useEffect(() => {
    if (held || !window.matchMedia(MOTION_OK).matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % facts.length), 3200);
    return () => clearInterval(id);
  }, [held]);

  useEffect(() => {
    const el = host.current!;
    const canvas = el.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    const moving = window.matchMedia(MOTION_OK).matches;
    const rand = (n: number) => ((Math.sin(n * 127.1) * 43758.5453) % 1 + 1) % 1;
    let nodes: Node[][] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    const pointer = { x: -999, y: -999 };
    // Each fact travels its own fixed routes, so the same phrase always traces the same way.
    const routes = facts.map((_, f) => Array.from({ length: 6 }, (_, r) => COLUMNS.map((count, c) => (c === 0 || c === COLUMNS.length - 1 ? f : Math.floor(rand(f * 31 + r * 7 + c * 3 + 1) * count)))));

    const draw = (now: number) => {
      const time = now / 1000;
      ctx.clearRect(0, 0, w, h);
      const at = nodes.map((col, c) =>
        col.map((n, i) => {
          const wave = moving ? Math.sin(time * 0.7 + i * 1.7 + c) * 5 : 0;
          const dx = n.x - pointer.x;
          const dy = n.y + wave - pointer.y;
          const push = Math.max(0, 1 - Math.hypot(dx, dy) / 150) * 26;
          const d = Math.hypot(dx, dy) || 1;
          return { x: n.x + (dx / d) * push, y: n.y + wave + (dy / d) * push };
        }),
      );
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(140,149,163,0.13)";
      ctx.beginPath();
      for (let c = 0; c < at.length - 1; c++)
        for (const a of at[c])
          for (const b of at[c + 1]) {
            const mid = (a.x + b.x) / 2;
            ctx.moveTo(a.x, a.y);
            ctx.bezierCurveTo(mid, a.y, mid, b.y, b.x, b.y);
          }
      ctx.stroke();

      nodes.forEach((col) => col.forEach((n) => (n.heat *= 0.93)));
      routes[chosen.current].forEach((route, r) => {
        const run = moving ? (time * 0.42 + r / 6) % 1 : 1;
        for (let c = 0; c < route.length - 1; c++) {
          const a = at[c][route[c]];
          const b = at[c + 1][route[c + 1]];
          const mid = (a.x + b.x) / 2;
          ctx.strokeStyle = "rgba(47,107,255,0.6)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.bezierCurveTo(mid, a.y, mid, b.y, b.x, b.y);
          ctx.stroke();
          const t = run * (route.length - 1) - c;
          nodes[c][route[c]].heat = Math.max(nodes[c][route[c]].heat, moving ? (Math.abs(t) < 0.12 ? 1 : 0.35) : 0.8);
          if (moving && t > 0 && t < 1) {
            const u = 1 - t;
            const x = u ** 3 * a.x + 3 * u * u * t * mid + 3 * u * t * t * mid + t ** 3 * b.x;
            const y = u ** 3 * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t ** 3 * b.y;
            ctx.fillStyle = "#f1f4f8";
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, 7);
            ctx.fill();
          }
        }
        const end = nodes[COLUMNS.length - 1][route[COLUMNS.length - 1]];
        end.heat = Math.max(end.heat, 0.8);
      });
      nodes.forEach((col, c) =>
        col.forEach((n, i) => {
          const p = at[c][i];
          ctx.fillStyle = n.heat > 0.08 ? `rgba(${47 + n.heat * 140},${107 + n.heat * 110},255,${0.45 + n.heat * 0.55})` : "#3a404b";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + n.heat * 5, 0, 7);
          ctx.fill();
        }),
      );
    };
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const resize = new ResizeObserver(() => {
      w = el.clientWidth;
      h = el.clientHeight;
      const ratio = Math.min(2, window.devicePixelRatio);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = COLUMNS.map((count, c) => Array.from({ length: count }, (_, i) => ({ x: 12 + ((w - 24) * c) / (COLUMNS.length - 1), y: (h * (i + 0.5)) / count, heat: 0 })));
      draw(0);
    });
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && moving) frame = requestAnimationFrame(loop);
    });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const leave = () => (pointer.x = pointer.y = -999);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    resize.observe(el);
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const pick = (i: number) => {
    setHeld(true);
    setActive(i);
  };

  return (
    <div>
      <p className="display !leading-[1.04] text-[clamp(2rem,5.4vw,6.4rem)]">
        {facts.map((f, i) => (
          <span key={f.fact}>
            {joins[i]}
            <span className={`transition-colors duration-500 ${i === active ? "text-volt" : ""}`}>{f.words}</span>
          </span>
        ))}
        .
      </p>
      <div className="mt-12 grid gap-6 lg:mt-20 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
        <div className="grid grid-cols-2 gap-x-5 lg:h-[30rem] lg:grid-cols-1" role="group" aria-label="Choose a fact to trace">
          {facts.map((f, i) => (
            <button key={f.fact} type="button" aria-pressed={i === active} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)} className={`border-b-2 py-4 text-left text-lg font-medium leading-tight transition-colors duration-500 lg:flex lg:items-center lg:border-b-0 lg:border-r-2 lg:py-0 ${i === active ? "border-volt text-frost" : "border-gunmetal text-steel hover:text-silver"}`}>
              {f.fact}
            </button>
          ))}
        </div>
        <div ref={host} aria-hidden="true" className="relative h-72 lg:h-[30rem]">
          <canvas className="absolute inset-0 size-full" />
        </div>
      </div>
      <p className="mt-6 text-steel">A simplified picture of a much larger network. The jacket is made up.</p>
    </div>
  );
}
