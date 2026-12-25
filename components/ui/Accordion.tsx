"use client";

import { useId } from "react";

type Props = {
  items: { q: string; a: string }[];
  open: number | null;
  onOpen: (i: number | null) => void;
  onHover?: (i: number | null) => void;
};

/** Large question list with a volt line under the open answer. */
export function Accordion({ items, open, onOpen, onHover }: Props) {
  const id = useId();
  return (
    <div onPointerLeave={() => onHover?.(null)}>
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div key={q} className="relative border-b border-gunmetal">
            <h3>
              <button
                type="button"
                id={`${id}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a-${i}`}
                onClick={() => onOpen(isOpen ? null : i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && onHover?.(i)}
                className={`group flex w-full items-center justify-between gap-6 py-6 text-left text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] transition-colors duration-300 [font-stretch:112%] lg:py-8 lg:text-[clamp(1.6rem,2.3vw,2.75rem)] ${
                  isOpen ? "text-frost" : "text-steel hover:text-frost"
                }`}
              >
                <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-3 motion-reduce:transform-none">{q}</span>
                <span
                  aria-hidden="true"
                  className={`grid size-11 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,border-color] duration-500 ease-out-expo lg:size-14 ${
                    isOpen ? "rotate-45 border-volt bg-volt text-white" : "border-gunmetal group-hover:border-frost"
                  }`}
                >
                  <svg viewBox="0 0 20 20" className="size-5">
                    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a-${i}`}
              role="region"
              aria-labelledby={`${id}-q-${i}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-700 ease-out-expo motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-[46ch] pb-10 pr-4 text-lg leading-relaxed text-silver transition-[opacity,translate] duration-700 ease-out-expo motion-reduce:transition-none lg:text-[1.4rem] lg:leading-[1.5] ${
                    isOpen ? "opacity-100 delay-100" : "translate-y-6 opacity-0"
                  }`}
                >
                  {a}
                </p>
              </div>
            </div>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-volt transition-transform duration-1000 ease-out-expo motion-reduce:transition-none ${isOpen ? "" : "scale-x-0"}`}
            />
          </div>
        );
      })}
    </div>
  );
}
