"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const screens = [
  {
    title: "It starts with a message",
    body: "The customer’s own words, untouched, with whatever they attached.",
    view: (
      <>
        <Bar left="Inbox" right="09:14" />
        <p className="mt-6 w-fit max-w-[85%] rounded-xl bg-volt px-5 py-4 text-lg leading-snug">The lamp arrived with a cracked shade. Can you help?</p>
        <Row label="Attached" value="1 photo" />
        <Row label="From" value="An existing customer" />
      </>
    ),
  },
  {
    title: "Then the facts",
    body: "The agent finds the order and the rule that applies, and keeps a link to both.",
    view: (
      <>
        <Bar left="Found" right="2 sources" />
        <Row label="Order" value="Arc lamp, brass" />
        <Row label="Delivered" value="Yesterday" />
        <Row label="Policy" value="Replace or refund" />
        <Row label="Window" value="30 days" />
      </>
    ),
  },
  {
    title: "A limit stops it",
    body: "The replacement costs more than this agent may approve. It doesn’t guess. It waits.",
    view: (
      <>
        <Bar left="Limits" right="Paused" />
        <p className="display mt-7 text-5xl lg:text-7xl">120</p>
        <p className="mt-2 text-silver">needed, with a limit of 80</p>
        <div className="mt-6 h-2 rounded-full bg-void">
          <div className="h-full w-2/3 rounded-full bg-volt" />
        </div>
      </>
    ),
  },
  {
    title: "A person decides",
    body: "One screen, one question and everything needed to answer it.",
    view: (
      <>
        <Bar left="Needs you" right="1 waiting" />
        <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight">Send a replacement lamp to this customer?</p>
        <div className="mt-8 flex gap-3">
          <span className="rounded-full bg-volt px-6 py-3 font-semibold">Approve</span>
          <span className="rounded-full px-6 py-3 font-semibold shadow-[inset_0_0_0_1px_var(--color-steel)]">Refund instead</span>
        </div>
      </>
    ),
  },
];

function Bar({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-4">
      <span className="font-semibold">{left}</span>
      <span className="text-steel">{right}</span>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-white/10 py-4 text-lg lg:text-xl last:border-0">
      <span className="text-steel">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}

const GAP = 1000;

/** Four console screens hang one behind the other; scrolling flies you through them. */
export function RunLayers() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-screen]");
        const place = (progress: number) => {
          // Each screen holds still long enough to read before the next approaches.
          const at = progress * (screens.length - 1);
          const whole = Math.min(screens.length - 2, Math.floor(at));
          const travel = gsap.parseEase("power2.inOut")(gsap.utils.clamp(0, 1, (at - whole - 0.25) / 0.5));
          const camera = (whole + travel) * GAP;
          layers.forEach((el, i) => {
            const z = camera - i * GAP;
            const gone = i < screens.length - 1 ? gsap.utils.clamp(0, 1, z / 560) : 0;
            const far = gsap.utils.clamp(0, 1, -z / (GAP * 3));
            const wide = window.innerWidth >= 1024;
            const x = (wide ? 22 + far * 34 : far * 24) + gone * gone * (wide ? 64 : 120);
            gsap.set(el, { z, x: `${x}vw`, y: `${-far * 30}vh`, rotationY: wide ? -12 : 0, filter: `brightness(${1 - far * 0.7})`, zIndex: screens.length - i, visibility: gone === 1 ? "hidden" : "visible" });
          });
          setActive(Math.round(whole + travel));
        };
        place(0);
        gsap.to({}, { scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 }, duration: 1, ease: "none", onUpdate() { place(this.progress()); } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="One request, four screens" className="relative motion-safe:h-[460vh]">
      <div className="gutter motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:min-h-[620px] motion-safe:overflow-hidden motion-reduce:py-24">
        <ol className="motion-safe:contents motion-reduce:grid motion-reduce:gap-16 lg:motion-reduce:grid-cols-2">
          {screens.map((s, i) => (
            <li key={s.title} className="motion-safe:contents">
              <div className={`motion-safe:absolute motion-safe:bottom-10 motion-safe:left-0 motion-safe:z-20 motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-out-expo lg:motion-safe:bottom-auto lg:motion-safe:top-1/2 lg:motion-safe:w-[42vw] lg:motion-safe:-translate-y-1/2 motion-safe:px-[clamp(1.25rem,3.4vw,4rem)] ${i === active ? "" : "motion-safe:pointer-events-none motion-safe:opacity-0"}`}>
                <h2 className="display text-[clamp(2.2rem,5.2vw,6rem)]">{s.title}</h2>
                <p className="mt-5 max-w-sm text-lg text-silver lg:text-xl">{s.body}</p>
              </div>
              <div className="motion-safe:pointer-events-none motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-8 motion-safe:h-[62%] lg:motion-safe:top-0 motion-safe:[perspective:1300px] motion-reduce:mt-8 lg:motion-safe:h-full" style={{ zIndex: screens.length - i }}>
                <div data-screen className="rounded-2xl bg-linear-to-b from-frost via-steel to-gunmetal p-px shadow-[0_0_120px_rgb(47_107_255/0.22)] motion-safe:absolute motion-safe:left-1/2 motion-safe:top-1/2 motion-safe:-ml-[41vw] motion-safe:-mt-[9rem] motion-safe:w-[82vw] sm:motion-safe:-ml-[14rem] sm:motion-safe:w-[28rem] lg:motion-safe:-ml-[20vw] lg:motion-safe:-mt-[27vh] lg:motion-safe:w-[40vw]">
                  <div className="min-h-72 rounded-[calc(1rem-1px)] bg-linear-to-br from-[#262b35] to-graphite p-6 lg:min-h-[54vh] lg:p-11">{s.view}</div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="absolute right-0 top-20 z-20 lg:top-24 px-[clamp(1.25rem,3.4vw,4rem)] text-steel motion-reduce:static motion-reduce:mt-10 motion-reduce:px-0">Demonstration with sample data</p>
      </div>
    </section>
  );
}
