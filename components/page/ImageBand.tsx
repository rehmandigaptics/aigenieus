"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";

/**
 * window: an opening widens to the full screen.
 * slats: five upright strips slide level and become one picture.
 * pan: the page holds still while the camera travels across the scene.
 * plate: a tall print set off-centre with a line of type laid over its edge.
 */
type Treatment = "window" | "slats" | "pan" | "plate";
type Props = { name: ImageKey; as?: Treatment; line?: string; position?: string };

const SLATS = 5;

/** A page's photograph. Renders nothing until the image is registered. */
export function ImageBand({ name, as = "window", line, position = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const shot = images[name];

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const through = { trigger: el, start: "top bottom", end: "bottom top", scrub: true };
      mm.add(MOTION_OK, () => {
        if (as === "window") {
          gsap.fromTo("[data-open]", { clipPath: "inset(6% 14% 6% 14% round 1.25rem)" }, { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 12%", scrub: 0.4 } });
          gsap.fromTo("[data-pan]", { yPercent: -7, scale: 1.12 }, { yPercent: 7, scale: 1, ease: "none", scrollTrigger: through });
        }
        if (as === "slats")
          gsap.fromTo("[data-slat]", { yPercent: (i: number) => (i % 2 ? -1 : 1) * (26 + i * 7) }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 8%", scrub: 0.5 } });
        if (as === "plate") {
          gsap.fromTo("[data-pan]", { yPercent: -7, scale: 1.14 }, { yPercent: 7, scale: 1.02, ease: "none", scrollTrigger: through });
          gsap.fromTo("[data-line]", { xPercent: -9 }, { xPercent: 5, ease: "none", scrollTrigger: through });
        }
      });
      mm.add(MOTION_OK_DESKTOP, () => {
        if (as === "pan") gsap.fromTo("[data-pan]", { xPercent: 0, scale: 1.08 }, { xPercent: -27, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  if (!shot) return null;

  if (as === "slats")
    return (
      <div ref={root} className="relative flex h-[70svh] overflow-hidden lg:h-svh">
        {Array.from({ length: SLATS }, (_, i) => (
          <div key={i} data-slat className="relative -mr-px h-full flex-1 overflow-hidden">
            <div className="absolute inset-y-0" style={{ width: `${SLATS * 100}%`, left: `${i * -100}%` }}>
              <Image src={shot.src} alt={i ? "" : shot.alt} fill sizes="(min-width: 768px) 100vw, 190vw" style={{ objectPosition: shot.focus }} className={`object-cover ${position}`} />
            </div>
          </div>
        ))}
      </div>
    );

  if (as === "pan")
    return (
      <div ref={root} className="relative h-[70svh] lg:motion-safe:h-[230vh]">
        <div className="sticky top-0 h-[70svh] overflow-hidden lg:h-svh">
          <div data-pan className="absolute inset-y-0 left-0 w-full origin-left lg:w-[137vw]">
            <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 140vw, 190vw" style={{ objectPosition: shot.focus }} className={`object-cover ${position}`} />
          </div>
        </div>
      </div>
    );

  if (as === "plate")
    return (
      <figure ref={root} className="relative overflow-x-clip py-10 lg:py-20">
        <div className="relative ml-[14vw] h-[62svh] overflow-hidden lg:ml-[36vw] lg:h-[118vh]">
          <div data-pan className="absolute inset-x-0 -inset-y-[8%]">
            <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 130vw, 190vw" style={{ objectPosition: shot.focus }} className={`object-cover ${position}`} />
          </div>
        </div>
        {line && (
          <figcaption data-line className="display gutter pointer-events-none absolute bottom-[14%] left-0 max-w-[14ch] text-[clamp(2.4rem,8vw,9.5rem)] lg:bottom-[20%]">
            {line}
          </figcaption>
        )}
      </figure>
    );

  return (
    <div ref={root} className="relative h-[70svh] lg:h-[105vh]">
      <div data-open className="absolute inset-0 overflow-hidden">
        <div data-pan className="absolute inset-x-0 -inset-y-[8%]">
          <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 110vw, 190vw" style={{ objectPosition: shot.focus }} className={`object-cover ${position}`} />
        </div>
      </div>
    </div>
  );
}
