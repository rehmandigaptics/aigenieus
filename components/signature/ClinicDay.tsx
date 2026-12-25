"use client";

import { useRef } from "react";
import { gsap, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";

const day = [
  { time: "07:30", title: "Before doors open", body: "Overnight messages are sorted. Two sound urgent, so they’re at the top of the nurse’s list with the reason shown." },
  { time: "09:10", title: "In the room", body: "The clinician talks to the patient, not the keyboard. With consent, a draft note is taken from the conversation." },
  { time: "09:25", title: "Between patients", body: "The clinician reads the draft, corrects one line and signs it. Nothing enters the record until they do." },
  { time: "12:40", title: "Referrals", body: "New letters are read and checked for missing details. One lacks a test result, so the sender is asked before it can cause a delay." },
  { time: "15:00", title: "An empty slot", body: "A cancellation comes in. People on the waiting list who asked for short notice are offered the time." },
  { time: "18:05", title: "Home on time", body: "Follow-ups are sent, tomorrow’s list is ready and the notes are already done." },
];

/** A working day that passes from dawn to dusk as the page scrolls. */
export function ClinicDay() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK_DESKTOP, () => {
        const el = strip.current!;
        const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true };
        gsap.to(el, { x: () => root.current!.clientWidth - el.scrollWidth, ease: "none", scrollTrigger });
        // The sun follows the same curve that is drawn behind it.
        const sun = el.parentElement!.querySelector<HTMLElement>("[data-sun]")!;
        const place = (t: number) => {
          const [a, b, c, d] = [(1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t ** 2, t ** 3];
          sun.style.left = `${((-40 * a + 260 * b + 1180 * c + 1480 * d) / 1440) * 100}%`;
          sun.style.top = `${((560 * a + 40 * b + 40 * c + 560 * d) / 600) * 100}%`;
        };
        const hour = { t: 0.1 };
        place(hour.t);
        gsap.to(hour, { t: 0.92, ease: "none", onUpdate: () => place(hour.t), scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="A day in a clinic" className="relative motion-safe:lg:h-[380vh]">
      <div tabIndex={0} role="region" aria-label="Timeline of the day" className="overflow-hidden max-lg:overflow-x-auto max-lg:py-20 max-lg:[scrollbar-width:none] lg:sticky lg:top-0 lg:h-screen lg:min-h-[640px] motion-reduce:overflow-x-auto">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-3/5 w-full lg:block" aria-hidden="true">
          <path d="M-40 560C260 40 1180 40 1480 560" fill="none" className="stroke-gunmetal" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-3/5 lg:block">
          <span data-sun className="absolute size-24 rounded-full bg-[radial-gradient(circle,#dbe5ff_0_18%,#2f6bff_34%,transparent_70%)] -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden" />
        </div>
        <ol ref={strip} className="relative flex w-max gap-10 px-5 lg:h-full lg:items-end lg:gap-[6vw] lg:px-[3.4vw] lg:pb-[9vh]">
          {day.map((d) => (
            <li key={d.time} className="w-[78vw] max-w-[24rem] lg:w-[34vw] lg:max-w-none">
              <p className="display text-[clamp(4.2rem,11vw,13rem)] tabular-nums">{d.time}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight lg:text-3xl">{d.title}</h3>
              <p className="mt-3 max-w-md text-lg text-silver lg:min-h-28">{d.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
