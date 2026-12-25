"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  as?: "h2" | "h3" | "p";
  className?: string;
  id?: string;
  children: React.ReactNode;
};

/** Reveals text line by line from behind a mask as it enters the viewport. */
export function SplitReveal({ as: Tag = "h2", className, id, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: ref.current, start: "top 86%", once: true },
          }),
      });
      return () => split.revert();
    });
  });

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
