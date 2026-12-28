import type { ReactNode } from "react";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const TORN = `polygon(0 0, 100% 0, 100% 97%, ${Array.from({ length: 19 }, (_, i) => `${95 - i * 5}% ${i % 2 ? 97 : 100}%`).join(", ")}, 0 97%)`;

function Tick() {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-volt text-white">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

/** The sum, worked the same way every time. */
function Sum() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-between gap-8 rounded-xl bg-white p-5 sm:p-7">
      <dl className="grid gap-3 text-lg tabular-nums xl:text-xl">
        {[["Team lunch", "62.00"], ["Coffee", "22.00"], ["Tax at 20%", "16.80"]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-silver">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-frost pt-4">
          <dt className="font-semibold">Total</dt>
          <dd className="display text-[clamp(2.2rem,3.6vw,4.2rem)] !leading-none">100.80</dd>
        </div>
      </dl>
      <ul className="grid gap-3">
        {["Adds up", "Tax rate is right", "Under the 250 limit"].map((r) => (
          <li key={r} className="flex items-center justify-between gap-4">
            {r} <Tick />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A receipt that has been in a pocket, what was read from it, and the question that follows. */
function Receipt() {
  return (
    <div aria-hidden="true" className="grid h-full items-center gap-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-6 xl:gap-10">
      <div className="mx-auto w-full max-w-60 -rotate-3 drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] sm:max-w-72 2xl:max-w-80">
        <div className="relative bg-[#f3efe6] px-5 pb-10 pt-6 2xl:px-7 2xl:pb-14 2xl:pt-9 text-[#2b2b2b]" style={{ clipPath: TORN }}>
          <div className="absolute inset-0 bg-[linear-gradient(112deg,transparent_30%,rgba(0,0,0,0.13)_31%,transparent_38%),linear-gradient(68deg,transparent_58%,rgba(0,0,0,0.11)_59%,transparent_67%),linear-gradient(174deg,transparent_46%,rgba(0,0,0,0.12)_47%,rgba(255,255,255,0.7)_48%,transparent_54%)]" />
          <p className="relative text-center font-semibold 2xl:text-lg">Harbour Café</p>
          <div className="relative mt-5 grid gap-2 text-base tabular-nums 2xl:mt-7 2xl:gap-3.5 2xl:text-lg">
            {[["Lunch x4", "62.00"], ["Coffee", "22.00"], ["Tax", "16.80"]].map(([k, v]) => (
              <p key={k} className="flex justify-between gap-2">
                <span>{k}</span>
                <span>{v}</span>
              </p>
            ))}
            <p className="mt-2 flex justify-between gap-2 border-t border-dashed border-[#2b2b2b]/50 pt-3 text-lg font-semibold">
              <span>Total</span>
              <span className="relative">
                <span className="blur-[3px]">100.80</span>
                <span className="absolute -inset-x-2 inset-y-0 rounded-full bg-[#7d5a35]/35 blur-[3px]" />
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="grid gap-3">
        <p className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3">
          Harbour Café <Tick />
        </p>
        <p className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3">
          Three lines read <Tick />
        </p>
        <p className="rounded-xl border border-dashed border-[#8fb0ff] px-4 py-3">Total is smudged, so it’s marked unsure</p>
        <p className="rounded-2xl rounded-bl-md bg-white px-4 py-3 leading-snug text-[#050608]">“Could you confirm the total on this receipt? We make it 100.80.”</p>
      </div>
    </div>
  );
}

function Card({ className, art, title, children }: { className: string; art: ReactNode; title: string; children: string }) {
  return (
    <div className={`flex flex-col gap-8 rounded-2xl p-6 sm:p-8 xl:p-10 ${className}`}>
      <div className="flex-1">{art}</div>
      <div>
        <h3 className="display text-[clamp(1.5rem,2.2vw,2.5rem)] !leading-[1.05]">{title}</h3>
        <p className="mt-4 max-w-xl text-lg leading-snug text-silver">{children}</p>
      </div>
    </div>
  );
}

/** One receipt, two kinds of work: code does the sum, the model does the reading. */
export function RulesAndReading() {
  return (
    <section className="gutter py-24 lg:py-36">
      <SplitReveal className="display max-w-[19ch] text-[clamp(1.85rem,5vw,6rem)]">Rules for rules. Models for reading.</SplitReveal>
      <Reveal className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
        <Card className="day lg:col-span-5" art={<Sum />} title="Code does the sums">
          Sums, limits and tax logic run as ordinary code, so the same input always gives the same answer. We never ask a language model to do arithmetic.
        </Card>
        <Card className="blue lg:col-span-7" art={<Receipt />} title="The model does the reading">
          The model does what it’s good at: reading a crumpled receipt, understanding an odd reference and writing the question to a supplier.
        </Card>
        <div className="flex flex-col justify-between gap-3 rounded-2xl bg-graphite p-6 sm:px-8 lg:col-span-12 lg:flex-row lg:items-center lg:gap-10 xl:px-10">
          <p className="text-lg">Our systems support your team’s work. They don’t give investment advice or make lending decisions.</p>
          <p className="shrink-0 text-base text-steel">An example receipt</p>
        </div>
      </Reveal>
    </section>
  );
}
