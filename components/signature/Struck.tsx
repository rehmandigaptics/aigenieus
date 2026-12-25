"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Item = { problem: string; answer: string; body: string };

/** Everyday problems, crossed out one by one as you read, each with what replaces it. */
export function Struck({ title, items, look = "lines", ground = "" }: { title: string; items: Item[]; look?: "lines" | "ledger"; ground?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-item]").forEach((el) => {
          const q = gsap.utils.selector(el);
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 74%", end: "top 34%", scrub: 0.5 } })
            .fromTo(q("[data-strike]"), { backgroundSize: "0% 0.09em" }, { backgroundSize: "100% 0.09em", duration: 1, ease: "none" })
            .to(q("[data-strike]"), { opacity: 0.38, duration: 0.5 }, 0.6)
            .from(q("[data-answer]"), { yPercent: 105, duration: 0.8, ease: "power3.out" }, 0.75)
            .from(q("[data-body]"), { opacity: 0, duration: 0.5 }, 1.2);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`py-24 lg:py-36 ${ground}`}>
      <div className="gutter">
        <h2 className="text-xl font-semibold">{title}</h2>
        <ul className={look === "ledger" ? "mt-10 lg:mt-16" : "mt-12 flex flex-col gap-20 lg:mt-20 lg:gap-32"}>
          {items.map((item, i) => (
            <li key={item.problem} data-item className={look === "ledger" ? "grid gap-x-[4vw] gap-y-3 border-t border-current/20 py-9 lg:grid-cols-2 lg:py-14" : i % 2 ? "lg:pl-[22vw]" : ""}>
              <p className={`display !leading-[1.02] ${look === "ledger" ? "type-lg" : "text-[clamp(2.1rem,4.6vw,5.8rem)]"}`}>
                <span data-strike className="bg-[linear-gradient(var(--color-volt),var(--color-volt))] bg-[length:100%_0.09em] bg-[position:0_58%] bg-no-repeat motion-reduce:opacity-60">
                  {item.problem}
                </span>
              </p>
              <div className={look === "ledger" ? "" : "mt-3"}>
                <p className={`display overflow-clip pb-[0.14em] !leading-[1.02] ${look === "ledger" ? "type-lg" : "text-[clamp(2.1rem,4.6vw,5.8rem)]"}`}>
                  <span data-answer className="block">
                    {item.answer}
                  </span>
                </p>
                <p data-body className="mt-4 max-w-lg text-lg text-silver lg:text-xl">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
