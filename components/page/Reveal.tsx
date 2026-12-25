"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Brings each direct child up into place, in sequence. */
export function Reveal({ as: Tag = "div", className, children }: { as?: "div" | "ul" | "ol" | "dl"; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>(ref.current!.children).forEach((child) => {
        gsap.from(child, { y: 56, opacity: 0, duration: 1.2, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: child, start: "top 92%", once: true } });
      });
    });
  });

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
