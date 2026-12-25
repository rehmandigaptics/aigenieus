"use client";

import Link from "next/link";
import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { HexGlyph, type GlyphName } from "@/components/ui/HexGlyph";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { faqs } from "@/lib/content";

/** Questions on the right; on the left, metal plates redraw themselves to match. */
export function Faqs() {
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? open;
  const glyph: GlyphName = shown === null ? "question" : faqs[shown].glyph;

  return (
    <section id="faqs" className="gutter grid gap-10 py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw] lg:py-44">
      <div className="flex items-center justify-between gap-6 lg:sticky lg:top-24 lg:block lg:self-start">
        <SplitReveal className="display type-xl">Fair questions</SplitReveal>
        <HexGlyph name={glyph} className="w-[36vw] max-w-52 shrink-0 lg:mt-12 lg:w-[min(100%,58vh)] lg:max-w-none" />
      </div>

      <div>
        <Accordion items={faqs} open={open} onOpen={setOpen} onHover={setHovered} />
        <p className="mt-10 text-lg text-steel">
          Wondering about something else?{" "}
          <Link href="/contact" className="text-frost underline decoration-volt decoration-2 underline-offset-[6px] transition-colors hover:text-volt">
            Ask us directly
          </Link>
        </p>
      </div>
    </section>
  );
}
