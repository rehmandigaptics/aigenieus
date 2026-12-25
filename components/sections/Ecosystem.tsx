"use client";

import { useRef, useState } from "react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { ecosystem } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const STEP = 360 / ecosystem.length;

/** Technology names engraved on a drum that turns with the scroll. */
export function Ecosystem() {
  const root = useRef<HTMLElement>(null);
  const drum = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const last = ecosystem.length - 1;
        gsap.fromTo(
          drum.current,
          { rotateX: 0 },
          {
            rotateX: last * STEP,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              onUpdate: (self) => setActive(Math.round(self.progress * last)),
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="ecosystem-title" className="relative motion-safe:h-[320vh]">
      <div className="sticky top-0 flex flex-col overflow-hidden motion-safe:h-svh motion-reduce:py-24">
        <div className="gutter relative z-10 motion-safe:pt-24 motion-safe:lg:absolute motion-safe:lg:bottom-14 motion-safe:lg:left-0 motion-safe:lg:w-[34rem] motion-safe:lg:pt-0">
          <SplitReveal id="ecosystem-title" className="display type-lg">
            Built on the best. Tied to none.
          </SplitReveal>
          <p aria-hidden="true" className="mt-5 h-14 max-w-xs text-lg text-steel motion-reduce:hidden">
            {ecosystem[active].role}
          </p>
        </div>

        <div className="relative grow [perspective:1100px] motion-safe:[mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)]">
          {/* Pushed back by its own radius so the front name sits at true size. */}
          <div className="display text-[clamp(3rem,11.5vw,13rem)] motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-1/2 motion-safe:[transform-style:preserve-3d] motion-safe:[transform:translateZ(-2.15em)] motion-reduce:text-5xl">
            <ul
              ref={drum}
              className="motion-safe:h-0 motion-safe:[transform-style:preserve-3d] motion-reduce:mt-12 motion-reduce:gap-y-4 motion-reduce:md:columns-2"
            >
              {ecosystem.map((tech, i) => (
                <li
                  key={tech.name}
                  className={`gutter transition-colors duration-300 motion-safe:absolute motion-safe:inset-x-0 motion-safe:-top-[0.5em] motion-safe:text-center motion-safe:leading-none motion-safe:[backface-visibility:hidden] motion-safe:[transform:rotateX(var(--turn))_translateZ(2.15em)] motion-safe:lg:text-right ${
                    i === active ? "text-frost" : "text-[#2c313a] motion-reduce:text-frost"
                  }`}
                  style={{ "--turn": `${-i * STEP}deg` } as React.CSSProperties}
                >
                  {tech.name}
                  <span className="sr-only">: {tech.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
