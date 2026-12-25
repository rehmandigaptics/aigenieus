"use client";

import Image from "next/image";
import { useRef } from "react";
import { reasons } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** A sheet of brushed metal. Each statement summons a photograph that trails the cursor. */
export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-sheet]",
          { clipPath: "inset(0% 5% 0% 5% round 2.5rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>("[data-title]").forEach((title) => {
          gsap.from(title, { yPercent: 112, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: title.parentElement, start: "top 90%", once: true } });
        });
      });

      const el = root.current;
      if (!el || !contextSafe || !window.matchMedia(`${MOTION_OK} and (hover: hover) and (min-width: 1024px)`).matches) return;
      const frame = el.querySelector<HTMLElement>("[data-follow]")!;
      const photos = gsap.utils.toArray<HTMLElement>("[data-follow-photo]", el);
      const toX = gsap.quickTo(frame, "x", { duration: 0.7, ease: "power3" });
      const toY = gsap.quickTo(frame, "y", { duration: 0.7, ease: "power3" });

      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        toX(e.clientX - r.left - frame.offsetWidth / 2);
        toY(e.clientY - r.top - frame.offsetHeight / 2);
        const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
        gsap.to(frame, { scale: row ? 1 : 0, duration: 0.6, ease: "expo.out", overwrite: "auto" });
        if (row) photos.forEach((p, i) => (p.style.opacity = String(+(i === Number(row.dataset.row)))));
      });
      const leave = contextSafe(() => {
        gsap.to(frame, { scale: 0, duration: 0.5, ease: "expo.out", overwrite: "auto" });
      });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" aria-labelledby="why-title" className="relative overflow-hidden text-void">
      <div data-sheet className="brushed gutter py-24 lg:py-36">
        <h2 id="why-title" className="type-md max-w-[22ch] font-semibold tracking-tight">
          Why teams trust aigenieus with work that matters
        </h2>
        <ul className="mt-14 lg:mt-24">
          {reasons.map((reason, i) => (
            <li key={reason.title} data-row={i} className="grid items-end gap-x-10 gap-y-3 border-t border-void/25 py-7 lg:grid-cols-[1fr_22rem] lg:py-9">
              <h3 className="display type-giant overflow-clip pb-[0.12em] lg:!text-[7vw]">
                <span data-title className="block">{reason.title}</span>
              </h3>
              <p className="max-w-md text-lg leading-snug lg:pb-4">{reason.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <div data-follow aria-hidden="true" className="pointer-events-none absolute left-0 top-0 hidden h-80 w-64 scale-0 overflow-hidden rounded-xl lg:block">
        {reasons.map((reason) => (
          <div key={reason.title} data-follow-photo className="absolute inset-0 opacity-0 transition-opacity duration-300">
            <Image src={reason.image} alt="" fill sizes="16rem" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
