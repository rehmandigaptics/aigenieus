"use client";

import { useState } from "react";
import { Shot } from "@/components/page/Shot";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { images, type ImageKey } from "@/lib/images";

type Props = { title: string; items: { title: string; body: string }[]; photo: ImageKey; look?: "follow" | "over" | "ladder"; ground?: string };

/**
 * Where the work gets used.
 * follow: a tall picture stays while the cases pass it.
 * over: one full-width scene, with the cases along its foot.
 * ladder: each case steps further across, the picture beneath.
 */
export function Cases({ title, items, photo, look = "follow", ground = "" }: Props) {
  const [active, setActive] = useState(0);
  const has = !!images[photo];

  if (look === "over")
    return (
      <section className={`night relative flex flex-col justify-between gap-16 overflow-hidden pt-24 lg:pt-32 ${has ? "min-h-svh" : ""}`}>
        {has && (
          <>
            <Shot name={photo} />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-void via-void/30 to-void/70" />
          </>
        )}
        <SplitReveal className="display type-xl gutter relative max-w-[17ch]">{title}</SplitReveal>
        <ul className="gutter relative grid lg:flex">
          {items.map((c, i) => (
            <li key={c.title} className="border-t border-white/30 transition-[flex-grow] duration-1000 ease-out-expo motion-reduce:transition-none lg:w-0" style={{ flexGrow: i === active ? 2.4 : 1 }}>
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} className="block w-full py-6 pr-6 text-left lg:min-h-64 lg:py-8">
                <span className={`display type-md block max-w-[15ch] transition-colors duration-500 ${i === active ? "" : "text-white/65"}`}>{c.title}</span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${i === active ? "grid-rows-[1fr] lg:delay-200" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden">
                    <span className="block max-w-md pt-4 text-lg leading-snug text-silver lg:w-[27rem] lg:text-xl">{c.body}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    );

  if (look === "ladder")
    return (
      <section className={`relative pt-24 lg:pt-36 ${ground}`}>
        <div className="gutter">
          <SplitReveal className="display type-xl max-w-[15ch]">{title}</SplitReveal>
          <Reveal as="ul" className="mt-14 lg:mt-20">
            {items.map((c, i) => (
              <li key={c.title} className="grid gap-x-8 gap-y-3 border-t border-current/20 py-8 max-lg:!pl-0 lg:grid-cols-[1fr_24rem] lg:items-end lg:py-12" style={{ paddingLeft: `${i * 9}vw` }}>
                <h3 className="display text-[clamp(1.9rem,4.4vw,5.4rem)]">{c.title}</h3>
                <p className="text-lg text-silver">{c.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
        {has ? (
          <div className="relative mt-10 h-[60svh] lg:h-[96vh]">
            <Shot name={photo} />
          </div>
        ) : (
          <div className="h-24 lg:h-36" />
        )}
      </section>
    );

  return (
    <section className={`grid lg:grid-cols-2 ${ground}`}>
      {has && (
        <div className="relative h-[64svh] lg:sticky lg:top-0 lg:h-svh">
          <div className="absolute inset-0">
            <Shot name={photo} sizes="(min-width: 1024px) 90vw, 180vw" />
          </div>
        </div>
      )}
      <div className={`gutter py-20 lg:py-0 ${has ? "lg:pl-[5vw]" : "lg:col-span-2"}`}>
        <h2 className={`text-xl font-semibold ${has ? "lg:pt-32" : "lg:pt-36"}`}>{title}</h2>
        <ul>
          {items.map((c) => (
            <li key={c.title} className={`flex flex-col justify-center border-b border-current/15 py-12 last:border-0 ${has ? "lg:min-h-[64svh]" : "lg:grid lg:grid-cols-[1fr_28rem] lg:items-end lg:gap-[5vw]"}`}>
              <SplitReveal as="h3" className="display type-xl max-w-[11ch]">
                {c.title}
              </SplitReveal>
              <p className="mt-6 max-w-md text-lg text-silver lg:text-xl">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
