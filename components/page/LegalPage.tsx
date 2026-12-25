"use client";

import { useRef, useState } from "react";
import { PageHero } from "@/components/page/PageHero";
import type { FormName } from "@/components/three/forms";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export type Clause = { id: string; title: string; short: string; body: string[] };

/** Legal text set for reading: a plain summary beside each clause and a running index. */
export function LegalPage({ title, intro, updated, clauses, form }: { title: string[]; form: FormName; intro: string; updated: string; clauses: Clause[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      root.current!.querySelectorAll("section").forEach((section, i) => {
        ScrollTrigger.create({ trigger: section, start: "top 40%", end: "bottom 40%", onToggle: (self) => self.isActive && setActive(i) });
      });
    },
    { scope: root },
  );

  return (
    <>
      <PageHero title={title} name={`Last updated ${updated}`} intro={intro} form={form} />
      <div ref={root} className="gutter grid gap-[5vw] py-20 lg:grid-cols-[22rem_minmax(0,1fr)] lg:py-32">
        <nav aria-label="On this page" className="hidden lg:block">
          <ol className="sticky top-28">
            {clauses.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={i === active ? "location" : undefined} className={`relative block py-1.5 transition-[color,padding] duration-500 ease-out-expo ${i === active ? "pl-6 text-frost" : "text-steel hover:text-frost"}`}>
                  <span aria-hidden="true" className={`absolute inset-y-2 left-0 w-1 rounded-full bg-volt transition-[scale] duration-500 ${i === active ? "" : "scale-y-0"}`} />
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {clauses.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-24 border-t border-gunmetal py-10 lg:py-16">
              <h2 className="display type-lg">{c.title}</h2>
              <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-[#7aa2ff]">{c.short}</p>
              <div className="mt-6 flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-silver">
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
