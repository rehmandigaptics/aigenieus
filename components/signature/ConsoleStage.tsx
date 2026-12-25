"use client";

import { useRef } from "react";
import { TaskChart } from "@/components/ui/TaskChart";
import { sample } from "@/lib/content";
import { gsap, MOTION_OK, MOTION_OK_DESKTOP, useGSAP } from "@/lib/gsap";

const panel = "absolute bg-linear-to-br from-[#2a303b] to-[#0e1014] shadow-[0_60px_90px_-30px_#000,inset_0_0_0_1px_rgb(198_204_213/0.28)]";

/** The product, taken apart and hung in the air. Leans with the pointer, and assembles as you scroll. */
export function ConsoleStage() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-layer]", { z: (i) => 500 + i * 220, y: 260, opacity: 0, duration: 1.9, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 40%", end: "bottom 40%", scrub: 0.4 } });
        tl.to("[data-rig]", { rotateX: 0, rotateZ: 0, rotateY: 0, scale: 1 }, 0);
      });
      mm.add(`${MOTION_OK_DESKTOP} and (hover: hover)`, () => {
        const rx = gsap.quickTo("[data-tilt]", "rotationX", { duration: 1.2, ease: "power3.out" });
        const ry = gsap.quickTo("[data-tilt]", "rotationY", { duration: 1.2, ease: "power3.out" });
        const move = contextSafe!((e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 6);
          rx((0.5 - e.clientY / window.innerHeight) * 5);
        });
        const el = root.current!;
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-hidden="true" className="relative overflow-hidden bg-[radial-gradient(80%_60%_at_50%_50%,#17306f,#0a1226_46%,var(--color-void)_78%)] py-6 lg:py-[14svh]">
      <div className="relative mx-auto my-10 h-[35rem] w-[80vw] [perspective:2400px] sm:w-[76vw] lg:my-0 lg:h-[clamp(32rem,40vw,46rem)] lg:w-[min(70vw,82rem)]">
        <div data-tilt className="absolute inset-0 [transform-style:preserve-3d]">
          <div data-rig className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(22deg) rotateZ(-6deg) rotateY(6deg) scale(.9)" }}>
            <div data-layer className={`${panel} inset-0 p-5 lg:p-9`} style={{ transform: "translateZ(0)" }}>
              <p className="flex justify-between border-b border-white/10 pb-4 text-lg font-semibold lg:text-2xl">
                Overview <span className="text-steel">Sample data</span>
              </p>
              <div className="mt-6 lg:mt-8 lg:w-[64%]">
                <TaskChart points={sample.daily} />
              </div>
            </div>
            <div data-layer className={`${panel} top-[17%] max-lg:hidden lg:-right-[4%] lg:w-[33%] lg:p-6 xl:p-7`} style={{ transform: "translateZ(40px)" }}>
              <p className="font-semibold lg:text-xl">Runs</p>
              <ul className="mt-3 lg:mt-5">
                {sample.runs.slice(0, 4).map((r) => (
                  <li key={r.task} className="flex items-center gap-3 border-t border-white/10 py-2.5 text-sm lg:py-3.5 xl:text-base">
                    <span className={`size-2.5 shrink-0 ${r.state === "Done" ? "bg-steel" : "bg-volt"}`} />
                    <span className="leading-tight">{r.task}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-layer className="absolute left-0 bottom-[23%] w-[84%] sm:bottom-[4%] bg-frost p-5 text-[#050608] shadow-[0_60px_90px_-30px_#000] sm:w-[46%] lg:-left-[4%] lg:bottom-[-5%] lg:w-[37%] lg:p-7" style={{ transform: "translateZ(80px)" }}>
              <p className="text-lg font-semibold leading-tight tracking-tight lg:text-2xl">{sample.approvals[0].title}</p>
              <p className="mt-2 text-sm lg:mt-3 lg:text-lg">{sample.approvals[0].why}</p>
              <p className="mt-4 flex gap-2 text-sm font-semibold lg:mt-6 lg:text-lg">
                <span className="rounded-full bg-volt px-5 py-2.5 text-white">Approve</span>
                <span className="rounded-full px-5 py-2.5">Decline</span>
              </p>
            </div>
            <div data-layer className="absolute bottom-[-4%] right-[2%] bg-volt px-6 py-5 text-white shadow-[0_60px_90px_-30px_#000] lg:right-[10%] lg:px-8 lg:py-6 xl:px-10 xl:py-8" style={{ transform: "translateZ(110px)" }}>
              <p className="lg:text-xl">Limit per refund</p>
              <p className="display text-5xl lg:text-7xl">80</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
