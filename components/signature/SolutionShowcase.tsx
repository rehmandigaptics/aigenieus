"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { scenes } from "@/components/signature/ServiceScenes";
import { gsap, MOTION_OK_DESKTOP, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { solutionLinks } from "@/lib/site";

const last = scenes.length - 1;
const more = "font-semibold underline decoration-volt decoration-2 underline-offset-[6px] transition-colors hover:text-volt";

/** An index of six services beside a stage where each one can be tried. Stacked on small screens. */
export function SolutionShowcase() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        trigger.current = ScrollTrigger.create({
          trigger: "[data-pinned]",
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => setActive(Math.min(last, Math.floor(progress * scenes.length))),
        });
        return () => {
          trigger.current = null;
        };
      });
    },
    { scope: root },
  );

  const go = (i: number) => {
    const t = trigger.current;
    if (t) window.scrollTo({ top: t.start + (t.end - t.start) * ((i + 0.5) / scenes.length), behavior: "smooth" });
  };

  return (
    <section ref={root} aria-label="All solutions">
      <div data-pinned className="relative hidden h-[560vh] lg:motion-safe:block">
        <div className="sticky top-0 grid h-svh min-h-[660px] grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden">
          <h2 className="sr-only">Our six services</h2>
          <ul className="flex flex-col justify-center bg-void pl-[clamp(1.25rem,3.4vw,4rem)] pr-[2.5vw] pt-16">
            {solutionLinks.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.href} className="relative border-b border-gunmetal last:border-0">
                  <button type="button" onClick={() => go(i)} aria-expanded={on} className={`display block w-full py-[1.5svh] text-left text-[clamp(2rem,3.5vw,4.6rem)] transition-colors duration-500 ${on ? "text-frost" : "text-steel hover:text-silver"}`}>
                    {scenes[i].name}
                  </button>
                  <div inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-sm pt-1 text-lg text-silver lg:text-xl">{s.note}</p>
                      <Link href={s.href} aria-label={`See how it works: ${s.label}`} className={`mb-6 mt-3 inline-block text-lg ${more}`}>
                        See how it works
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="relative overflow-hidden">
            {scenes.map(({ name, ground, View }, i) => (
              <div
                key={name}
                role="group"
                aria-label={`${name}, example`}
                inert={i !== active}
                className={`absolute inset-0 flex flex-col justify-center px-[5vw] pt-16 transition-[clip-path] duration-[1100ms] ease-out-expo ${ground}`}
                style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
              >
                <View on={i === active} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ul className="lg:motion-safe:hidden">
        {solutionLinks.map((s, i) => {
          const { name, ground, View } = scenes[i];
          return (
            <li key={s.href}>
              <div className="gutter pb-10 pt-16">
                <h2 className="display text-[clamp(2.5rem,11vw,5.5rem)]">{name}</h2>
                <p className="mt-3 text-lg text-silver">{s.note}</p>
                <Link href={s.href} aria-label={`See how it works: ${s.label}`} className={`mt-3 inline-block text-lg ${more}`}>
                  See how it works
                </Link>
              </div>
              <div className={`gutter py-14 ${ground}`}>
                <View on />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
