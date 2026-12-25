"use client";

import { useRef } from "react";

type TabsProps = { label: string; items: string[]; active: number; onSelect: (i: number) => void; className?: string; itemClassName?: (on: boolean) => string };

const pill = (on: boolean) => `rounded-full border px-5 py-2.5 transition-colors duration-300 ${on ? "border-volt bg-volt text-white" : "border-gunmetal text-silver hover:border-steel hover:text-frost"}`;

/** Accessible tab list with arrow-key movement. Pair with `TabPanel` using the same id. */
export function TabList({ id, label, items, active, onSelect, className = "flex flex-wrap gap-2", itemClassName = pill }: TabsProps & { id: string }) {
  const list = useRef<HTMLDivElement>(null);
  const move = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    onSelect(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  };
  return (
    <div ref={list} role="tablist" aria-label={label} onKeyDown={move} className={className}>
      {items.map((item, i) => (
        <button key={item} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => onSelect(i)} className={itemClassName(i === active)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export function TabPanel({ id, active, className, children }: { id: string; active: number; className?: string; children: React.ReactNode }) {
  return (
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className={className}>
      {children}
    </div>
  );
}
