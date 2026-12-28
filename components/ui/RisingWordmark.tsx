"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** The footer's oversized name, letters lifting into place once it comes into view.
 *  Not tied to scroll position: the footer outlives page changes, so measured positions go stale. */
export function RisingWordmark() {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        if (!el) return;
        const rise = gsap.from("span", { yPercent: 70, stagger: 0.05, duration: 0.9, ease: "expo.out", paused: true });
        const seen = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            rise.play();
            seen.disconnect();
          },
          { threshold: 0.15 },
        );
        seen.observe(el);
        return () => seen.disconnect();
      });
    },
    { scope: root },
  );

  return (
    <p ref={root} aria-hidden="true" className="display flex select-none justify-center overflow-hidden pb-[0.02em] text-[17.6vw] !leading-[1.12]">
      {[..."aigenieus"].map((letter, i) => (
        <span key={i} className="block">
          {letter}
        </span>
      ))}
    </p>
  );
}
