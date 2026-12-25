"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** The footer's oversized name, letters lifting into place as the page ends. */
export function RisingWordmark() {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("span", { yPercent: 70, stagger: 0.06, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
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
