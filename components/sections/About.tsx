"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** A small window between two words opens until the room fills the screen. */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: MOTION_OK, wide: "(min-width: 1024px)" }, (context) => {
        const { ok, wide } = context.conditions as { ok: boolean; wide: boolean };
        if (!ok) return;
        const split = SplitText.create("[data-statement]", { type: "words" });
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4 } })
          .fromTo(
            "[data-window]",
            { clipPath: wide ? "inset(30% 33% 30% 33% round 1rem)" : "inset(33% 14% 33% 14% round 1rem)" },
            { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 1, ease: "power2.inOut" },
            0,
          )
          .fromTo("[data-photo]", { scale: 1.35 }, { scale: 1, duration: 1.6 }, 0)
          .fromTo("[data-word='1']", { xPercent: 0 }, { xPercent: -60, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 0.15)
          .fromTo("[data-word='2']", { xPercent: 0 }, { xPercent: 60, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 0.15)
          .fromTo("[data-shade]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.75)
          .fromTo(split.words, { opacity: 0 }, { opacity: 1, stagger: 0.03, duration: 0.15 }, 0.95)
          .fromTo("[data-note]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.6)
          .to({}, { duration: 0.3 });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative motion-safe:h-[340vh]">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <div data-window className="absolute inset-0 overflow-hidden">
          <div data-photo className="absolute inset-0">
            <Image
              src="/images/volt-about-studio.webp"
              alt="A blue chair at a long desk in a dark studio, city lights beyond the windows"
              fill
              sizes="(min-width: 768px) 110vw, 230vw"
              className="object-cover object-[66%_50%] lg:object-center"
            />
          </div>
          <div data-shade className="absolute inset-0 bg-linear-to-t from-void via-void/55 to-transparent lg:bg-linear-to-r" />
        </div>

        <h2 className="display type-giant gutter absolute inset-0 flex flex-col justify-between py-24 motion-reduce:relative motion-reduce:block motion-reduce:pb-0 lg:py-20">
          <span data-word="1" className="block">Quiet </span>
          <span data-word="2" className="block text-right motion-reduce:text-left">machinery</span>
        </h2>

        <div className="gutter absolute inset-x-0 bottom-0 pb-12 lg:pb-16">
          <p data-statement className="type-lg max-w-[22ch] font-medium leading-[1.12] tracking-[-0.03em] [font-stretch:112%]">
            We build the systems behind the scenes, so people can get on with the work only they can do.
          </p>
          <p data-note className="mt-6 max-w-md text-silver">
            aigenieus is strategy, design and engineering in one small team. The people who learn how your business runs are the ones who build for it.
          </p>
        </div>
      </div>
    </section>
  );
}
