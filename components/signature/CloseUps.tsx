"use client";

import { useRef } from "react";
import { gsap, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";

const details = [
  {
    title: "The pause",
    body: "One press stops an agent mid-task. Its work is kept, so nothing has to start again.",
    tone: "blue",
    art: (
      <g>
        <rect x="60" y="70" width="680" height="320" rx="160" fill="#2f6bff" />
        <circle cx="580" cy="230" r="132" fill="#f1f4f8" />
        <path d="M553 172v116M607 172v116" stroke="#050608" strokeWidth="26" />
      </g>
    ),
  },
  {
    title: "The source",
    body: "Every answer carries a line back to the page it came from. Press it and you’re there.",
    tone: "bg-[#f1f4f8] text-[#050608]",
    art: (
      <g fill="none">
        <path d="M40 120h520M40 200h640M40 280h250M530 280h170M40 360h440" stroke="#b9c1cd" strokeWidth="30" />
        <path d="M310 280h200" stroke="#2f6bff" strokeWidth="58" />
        <path d="M410 309v62c0 50 40 60 90 60h260" stroke="#2f6bff" strokeWidth="7" />
        <circle cx="766" cy="431" r="18" fill="#2f6bff" />
      </g>
    ),
  },
  {
    title: "The line",
    body: "A limit is a place, not a warning. When an agent reaches it, it stops and asks.",
    tone: "bg-[#1d2027] text-white",
    art: (
      <g>
        <path d="M0 240h800" stroke="#59616e" strokeWidth="34" />
        <path d="M0 240h516" stroke="#2f6bff" strokeWidth="34" />
        <path d="M520 60v360" stroke="#f1f4f8" strokeWidth="12" />
        <circle cx="516" cy="240" r="58" fill="#f1f4f8" />
      </g>
    ),
  },
  {
    title: "The signature",
    body: "Who approved it, when and what they were shown. Written once and never edited.",
    tone: "brushed text-[#050608]",
    art: (
      <g fill="none" stroke="#050608" strokeLinecap="round">
        <path d="M70 300c60-160 130-210 140-150s-90 190-40 190 90-120 130-120-20 100 20 100 70-110 110-110-30 110 20 110 80-140 180-160" strokeWidth="13" />
        <path d="M60 390h680" strokeWidth="5" />
      </g>
    ),
  },
];

/** Four details of the interface at absurd magnification, side by side. */
export function CloseUps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const travel = () => track.scrollWidth - window.innerWidth;
        const move = gsap.to(track, { x: () => -travel(), ease: "none", scrollTrigger: { trigger: "[data-wall]", start: "top top", end: () => `+=${travel()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
        gsap.utils.toArray<SVGElement>("[data-art]").forEach((el) => {
          gsap.fromTo(el, { scale: 1.5, xPercent: 14 }, { scale: 1, xPercent: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, containerAnimation: move, start: "left right", end: "left 15%", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Details, up close">
      <div data-wall className="overflow-clip">
        <div data-track className="flex flex-col lg:motion-safe:h-svh lg:motion-safe:min-h-[640px] lg:motion-safe:w-max lg:motion-safe:flex-row">
          {details.map((d) => (
            <article key={d.title} className={`flex shrink-0 flex-col justify-between gap-6 overflow-clip pb-14 pt-10 lg:pb-16 lg:pt-28 lg:motion-safe:w-[70vw] ${d.tone}`}>
              <svg data-art viewBox="0 0 800 480" className="min-h-0 w-full grow" aria-hidden="true">
                {d.art}
              </svg>
              <div className="gutter grid gap-x-[4vw] gap-y-4 lg:grid-cols-[1fr_22rem] lg:items-end">
                <h2 className="display text-[clamp(2.3rem,4.6vw,5.8rem)]">{d.title}</h2>
                <p className="text-lg lg:text-xl">{d.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
