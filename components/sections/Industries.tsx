"use client";

import Image from "next/image";
import { useRef } from "react";
import { industries } from "@/lib/content";
import { gsap, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";

const FRAMES = [
  "lg:w-[74vw] lg:h-[76vh]",
  "lg:w-[46vw] lg:h-[58vh] lg:self-end",
  "lg:w-[58vw] lg:h-[70vh]",
  "lg:w-[50vw] lg:h-[80vh] lg:self-end",
];

/** Vertical scroll drives a horizontal film strip; on touch it swipes natively. */
export function Industries() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        const el = strip.current!;
        const scroll = gsap.to(el, {
          x: () => root.current!.clientWidth - el.scrollWidth,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-pan]").forEach((pan) => {
          gsap.fromTo(pan, { xPercent: -7 }, { xPercent: 7, ease: "none", scrollTrigger: { trigger: pan.parentElement, containerAnimation: scroll, start: "left right", end: "right left", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="industries" className="relative motion-safe:lg:h-[420vh]">
      <div tabIndex={0} role="region" aria-label="Industries" className="overflow-hidden lg:sticky lg:top-0 lg:h-screen motion-reduce:lg:overflow-x-auto max-lg:overflow-x-auto max-lg:snap-x max-lg:snap-mandatory max-lg:pb-24 max-lg:[scrollbar-width:none]">
        <div ref={strip} className="flex w-max items-stretch gap-4 px-5 lg:h-full lg:items-start lg:gap-[7vw] lg:px-[3.4vw] lg:py-[8vh]">
          <div className="flex w-[78vw] shrink-0 snap-center items-center lg:h-full lg:w-[44vw]">
            <h2 className="display type-giant lg:!text-[8.4vw]">
              At home in hard places
            </h2>
          </div>
          {industries.map((item, i) => (
            <article key={item.name} className={`relative h-[70svh] w-[82vw] shrink-0 snap-center overflow-hidden rounded-xl ${FRAMES[i]}`}>
              <div data-pan className="absolute -inset-x-[9%] inset-y-0">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 82vw, 130vw" className="object-cover" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-void/95 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-10">
                <h3 className="display text-[clamp(2rem,5vw,6rem)]">{item.name}</h3>
                <p className="mt-3 max-w-md text-lg text-silver">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
