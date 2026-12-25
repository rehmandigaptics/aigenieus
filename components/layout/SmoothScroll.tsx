"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

/** Drives Lenis from GSAP's ticker so ScrollTrigger and scrolling share one clock. */
export function SmoothScroll() {
  const pathname = usePathname();
  const instance = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ anchors: true, lerp: 0.11 });
    const tick = (time: number) => lenis.raf(time * 1000);
    instance.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance.current = null;
    };
  }, []);

  // A new page starts from rest, with its own scroll length.
  useEffect(() => {
    instance.current?.stop();
    instance.current?.start();
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => window.clearTimeout(refresh);
  }, [pathname]);

  return null;
}
