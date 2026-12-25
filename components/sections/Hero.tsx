"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { CONTACT_HREF } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const IntelligenceCore = dynamic(() => import("@/components/three/IntelligenceCore"), { ssr: false });

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** The core fills the screen; scrolling opens its shell and passes through it. */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const open = useRef({ value: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 } })
          .to(open.current, { value: 1, duration: 1, ease: "power1.in" }, 0)
          .to("[data-line='1']", { xPercent: -28, autoAlpha: 0, duration: 0.6 }, 0.04)
          .to("[data-line='2']", { xPercent: 28, autoAlpha: 0, duration: 0.6 }, 0.04)
          .to("[data-foot]", { autoAlpha: 0, y: 40, duration: 0.25 }, 0)
          .to("[data-stage]", { scale: 1.7, duration: 1, ease: "power1.in" }, 0)
          .to("[data-stage]", { autoAlpha: 0, duration: 0.25 }, 0.75);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative motion-safe:h-[210svh]">
      <div className="sticky top-0 flex h-svh min-h-[600px] flex-col justify-end overflow-hidden">
        <div data-stage className="absolute inset-0">
          <div className="fade-in absolute inset-0" style={delay(0.1)}>
            <IntelligenceCore open={open} />
          </div>
        </div>

        <div className="gutter pointer-events-none relative pb-8 lg:pb-12">
          <h1 className="display type-giant">
            <span data-line="1" className="block">
              <span className="rise" style={delay(0.25)}>
                <span>Intelligence, </span>
              </span>
            </span>
            <span data-line="2" className="block lg:text-right">
              <span className="rise" style={delay(0.4)}>
                <span>put to work.</span>
              </span>
            </span>
          </h1>
          <div data-foot className="mt-7 lg:mt-10">
            <div className="fade-in flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between" style={delay(0.9)}>
              <p className="max-w-md text-lg text-silver">
                aigenieus builds AI agents, custom AI systems and automation for teams with bigger things to do.
              </p>
              <div className="pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-3">
                <MagneticLink href={CONTACT_HREF}>Start a project</MagneticLink>
                <a href="#agents" className="group py-2">
                  Talk to an agent
                  <span className="block h-px origin-left bg-frost transition-transform duration-500 ease-out-expo group-hover:scale-x-50" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
