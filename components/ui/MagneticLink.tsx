"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "volt" | "frost";
  size?: "md" | "lg";
  className?: string;
};

const tones = {
  volt: "bg-volt text-white hover:bg-frost hover:text-void",
  frost: "bg-frost text-void hover:bg-volt hover:text-white",
};
const sizes = { md: "px-5 py-2.5 text-base", lg: "px-8 py-4 text-lg" };

/** Primary pill link that leans toward the pointer. */
export function MagneticLink({ href, children, tone = "volt", size = "lg", className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP((_, contextSafe) => {
    const el = ref.current;
    if (!el || !contextSafe) return;
    if (!window.matchMedia(`${MOTION_OK} and (hover: hover)`).matches) return;

    const move = contextSafe((e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.22,
        y: (e.clientY - r.top - r.height / 2) * 0.3,
        duration: 0.5,
        ease: "power3.out",
      });
    });
    const leave = contextSafe(() => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
    });

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });

  return (
    <Link
      ref={ref}
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors duration-300 ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
