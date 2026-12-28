"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** A statement whose words light up as they are read. */
export function LitText({ as: Tag = "p", children, className = "type-xl max-w-[18ch]" }: { as?: "p" | "h2"; children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 48%", scrub: 0.4 } });
      return () => split.revert();
    });
  });

  return (
    <Tag ref={ref as never} className={`display !leading-[1.02] ${className}`}>
      {children}
    </Tag>
  );
}
