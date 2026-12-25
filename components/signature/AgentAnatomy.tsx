"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const layers = [
  { name: "Goal", body: "One job, written in plain language, with a clear test for done. A vague goal is the most common reason agents disappoint, so we spend time here." },
  { name: "Knowledge", body: "The policies, records and past cases it may read. It looks facts up each time, so an updated policy takes effect straight away." },
  { name: "Tools", body: "The actions it can take: search an order, book a slot, draft a refund. Each one is a small, tested connection to software you already use." },
  { name: "Limits", body: "What it may never do, what it may do up to a point and what always needs a person. These rules sit outside the model, so it can’t talk its way past them." },
  { name: "Record", body: "Every step, source and decision, kept in order. When something looks odd, you can read exactly what happened." },
];

/** Five metal sheets pull apart as you scroll; the sheet in hand is explained. */
export function AgentAnatomy() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        trigger.current = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => setActive(Math.min(layers.length - 1, Math.floor(self.progress * layers.length))),
        });
        gsap.from("[data-stack]", { "--gap": 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "top top", scrub: 0.5 } });
        return () => {
          trigger.current = null;
        };
      });
    },
    { scope: root },
  );

  const select = (i: number) => {
    const t = trigger.current;
    if (t) window.scrollTo({ top: t.start + (t.end - t.start) * ((i + 0.5) / layers.length), behavior: "smooth" });
    else setActive(i);
  };

  return (
    <section ref={root} aria-labelledby="anatomy" className="relative motion-safe:h-[440vh]">
      <div className="gutter sticky top-0 flex h-svh min-h-[660px] flex-col gap-4 overflow-hidden pb-8 pt-20 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[4vw] lg:py-20">
        <div className="lg:flex lg:h-full lg:flex-col lg:justify-between">
          <h2 id="anatomy" className="display type-lg max-w-[12ch]">
            What’s inside an agent
          </h2>
          <div aria-live="polite" className="mt-5 min-h-44 lg:min-h-64">
            <h3 className="display type-xl text-volt">{layers[active].name}</h3>
            <p className="mt-4 max-w-md text-silver lg:text-lg">{layers[active].body}</p>
          </div>
        </div>
        <div className="relative min-h-0 grow [perspective:1800px] lg:h-full">
          <div data-stack className="absolute left-1/2 top-1/2 size-[min(64vw,34svh)] [--gap:1] [transform-style:preserve-3d] [transform:translate(-50%,-50%)_rotateX(58deg)_rotateZ(-42deg)] lg:size-[min(27vw,50vh)]">
            {layers.map((layer, i) => (
              <button
                key={layer.name}
                type="button"
                aria-pressed={i === active}
                onClick={() => select(i)}
                className={`absolute inset-0 flex items-end rounded-[7%] border p-[6%] text-left transition-[background-color,border-color,color,opacity] duration-700 ${
                  i === active ? "border-white/60 bg-volt text-white" : i > active ? "border-steel/40 bg-gunmetal/45 text-silver" : "border-steel/60 bg-gunmetal text-silver"
                }`}
                style={{ transform: `translateZ(calc(${(i - 2) * 5.2}rem * var(--gap) * var(--spread, 1)))` }}
              >
                <span className="display text-[clamp(1rem,1.7vw,1.9rem)]">{layer.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
