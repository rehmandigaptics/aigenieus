"use client";

import Image from "next/image";
import { useRef } from "react";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type PhotoTileProps = {
  title: string;
  body: string;
  image: string;
  alt: string;
  sizes: string;
  className: string;
  imageClassName?: string;
};

function PhotoTile({ title, body, image, alt, sizes, className, imageClassName = "" }: PhotoTileProps) {
  return (
    <article data-tile className={`group relative flex flex-col justify-end overflow-hidden rounded-xl bg-graphite ${className}`}>
      <div data-drift className="absolute inset-x-0 -inset-y-[8%]">
        <Image src={image} alt={alt} fill sizes={sizes} className={`object-cover transition-[scale] duration-[1400ms] ease-out-expo group-hover:scale-105 ${imageClassName}`} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-void/95 to-transparent" />
      <div className="relative p-6 lg:p-8">
        <h3 className="display type-md">{title}</h3>
        <p className="mt-2 max-w-[38ch] text-silver">{body}</p>
      </div>
    </article>
  );
}

/** Asymmetric bento: photographs, one brushed-metal plate and one drawn tile. */
export function Solutions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
          gsap.from(tile, { clipPath: "inset(22% 8% 22% 8% round 1rem)", opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: tile, start: "top 88%", once: true } });
          const drift = tile.querySelector("[data-drift]");
          if (drift) gsap.fromTo(drift, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="solutions" className="py-28 lg:py-44">
      <div className="gutter">
        <SplitReveal className="display type-xl max-w-[15ch]">Built for the problem you actually have</SplitReveal>
      </div>
      <div className="mt-14 grid gap-2 px-2 lg:mt-24 lg:auto-rows-[19rem] lg:grid-cols-12">
        <PhotoTile
          title="Custom AI systems"
          body="When nothing off the shelf fits, we design and build the thing that does."
          image="/images/volt-vessel-hall.webp"
          alt="Blue vapour rising from a glass vessel in a vast dark hall"
          sizes="(min-width: 1024px) 58vw, 200vw"
          className="min-h-[26rem] lg:col-span-7 lg:row-span-2"
          imageClassName="object-[74%_50%]"
        />
        <PhotoTile
          title="Knowledge assistants"
          body="Policies, contracts and manuals your team can simply ask. Every answer cites its page."
          image="/images/volt-solution-knowledge.webp"
          alt="Blue light moving between dark archive shelves"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="min-h-[32rem] lg:col-span-5 lg:row-span-3"
        />
        <PhotoTile
          title="AI strategy"
          body="Where AI will earn its keep, where it won’t, and what to do first."
          image="/images/volt-solution-systems.webp"
          alt="A stack of glass blocks with one glowing blue at its heart"
          sizes="(min-width: 1024px) 34vw, 100vw"
          className="min-h-[32rem] lg:col-span-4 lg:row-span-2"
        />
        <article data-tile className="brushed flex min-h-64 flex-col justify-between rounded-xl p-6 text-void lg:col-span-3 lg:p-8">
          <svg viewBox="0 0 120 40" className="w-28" aria-hidden="true">
            <path d="M8 20h30m14 0h16m14 0h30" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="45" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="75" cy="20" r="7" className="fill-volt" />
          </svg>
          <div>
            <h3 className="display type-md">Intelligent automation</h3>
            <p className="mt-2">Work that moves itself from one step to the next.</p>
          </div>
        </article>
        <PhotoTile
          title="Integration"
          body="Connected to the CRM, ERP and inboxes you already run on, then monitored and maintained."
          image="/images/volt-solution-integration.webp"
          alt="Steel couplings joining glass tubes that carry blue light"
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="min-h-[24rem] lg:col-span-8"
        />
      </div>
    </section>
  );
}
