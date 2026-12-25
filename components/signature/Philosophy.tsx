"use client";

import { useRef } from "react";
import { gsap, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";

const panels = [
  { label: "Our mission", title: "Give clever people their time back", body: "If a job is the same every week and nobody would miss it, a machine should have it.", tone: "blue", w: "lg:motion-safe:w-[74vw]" },
  { label: "What we believe", title: "Small teams do careful work", body: "The people in your first meeting are the ones writing the code. Nothing gets lost in a handover, because there isn’t one.", tone: "bg-graphite", w: "lg:motion-safe:w-[66vw]" },
  { label: "What we believe", title: "Boring is a compliment", body: "The best systems are the ones you forget about. We’d rather build something dependable than something that gets applause in a meeting.", tone: "brushed text-void", w: "lg:motion-safe:w-[58vw]" },
  { label: "What we believe", title: "Say it plainly", body: "If we can’t explain what a system does in a paragraph, we haven’t understood it. You’ll never need a glossary to read our emails.", tone: "bg-gunmetal", w: "lg:motion-safe:w-[50vw]" },
  { label: "Our vision", title: "Work that feels like the interesting part", body: "We’d like the word “AI” to become as dull as “electricity”: always on, rarely discussed and never in charge.", tone: "bg-frost text-void", w: "lg:motion-safe:w-[78vw]" },
];

/** Mission, beliefs and vision as one long wall you walk along. */
export function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const travel = () => track.scrollWidth - window.innerWidth;
        const walk = gsap.to(track, { x: () => -travel(), ease: "none", scrollTrigger: { trigger: "[data-wall]", start: "top top", end: () => `+=${travel()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
        gsap.utils.toArray<HTMLElement>("[data-heading]").forEach((h, i) => {
          if (i) gsap.from(h, { xPercent: 34, ease: "none", scrollTrigger: { trigger: h.parentElement, containerAnimation: walk, start: "left right", end: "left 12%", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Mission, beliefs and vision">
      <div data-wall className="overflow-clip">
        <div data-track className="flex flex-col lg:motion-safe:h-svh lg:motion-safe:min-h-[640px] lg:motion-safe:w-max lg:motion-safe:flex-row">
          {panels.map((p) => (
            <article key={p.title} className={`flex shrink-0 flex-col justify-between gap-16 overflow-clip px-[clamp(1.25rem,3.4vw,4rem)] py-16 lg:pb-16 lg:pt-32 ${p.tone} ${p.w}`}>
              <p className="text-xl font-semibold">{p.label}</p>
              <div data-heading>
                <h2 className="display max-w-[13ch] text-[clamp(2.3rem,5vw,6.3rem)]">{p.title}</h2>
                <p className="mt-8 max-w-lg text-lg lg:text-xl">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
