"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const stops = [
  { title: "“Will it fit?”", body: "The assistant reads the size guide and past returns, then gives a straight answer before the shopper gives up." },
  { title: "Order placed", body: "Address checked, odd orders held for a look and the rest sent straight to the warehouse." },
  { title: "Packed", body: "Items are grouped by where they sit on the shelves. Low stock is noticed as it’s picked, not next week." },
  { title: "On its way", body: "A van breaks down. Customers on that route hear about it, with a new time, before they think to ask." },
  { title: "“It’s the wrong colour”", body: "One photo is enough. The return is approved under your policy and the right one is already reserved." },
  { title: "Back on the shelf", body: "The reason for the return reaches the product team, who fix the photograph that caused it." },
];

/** A parcel travels the page with the reader, there and back. */
export function ParcelJourney() {
  const root = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-parcel]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom 55%", scrub: 0.4 } });
        gsap.fromTo("[data-road]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom 55%", scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>("[data-stop]").forEach((stop, i) => {
          ScrollTrigger.create({ trigger: stop, start: "top 58%", onEnter: () => setReached(i), onLeaveBack: () => setReached(i - 1) });
        });
        return () => setReached(-1);
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative ml-2 lg:ml-0">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-gunmetal lg:left-1/2" />
      <span data-road aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 origin-top bg-volt motion-reduce:hidden lg:left-1/2" />
      <span data-parcel aria-hidden="true" className="absolute left-0 z-10 -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden lg:left-1/2">
        <svg viewBox="0 0 80 80" className="w-14 lg:w-24">
          <path d="M40 6 72 22v36L40 74 8 58V22z" className="fill-gunmetal" />
          <path d="M40 6 72 22 40 38 8 22z" className="fill-silver" />
          <path d="M40 38 72 22v36L40 74z" className="fill-steel" />
          <path d="m24 14 32 16v14l-8 4V34L16 18z" className="fill-volt" />
        </svg>
      </span>
      {stops.map((s, i) => (
        <li key={s.title} data-stop className={`pb-24 pl-12 transition-opacity duration-700 last:pb-0 lg:w-1/2 lg:pb-32 lg:pl-0 ${i % 2 ? "lg:ml-auto lg:pl-[8vw]" : "lg:pr-[8vw] lg:text-right"} ${reached < i ? "motion-safe:opacity-30" : ""}`}>
          <h3 className="display type-xl lg:!text-[4.6vw]">{s.title}</h3>
          <p className={`mt-4 max-w-md text-lg text-silver ${i % 2 ? "" : "lg:ml-auto"}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
