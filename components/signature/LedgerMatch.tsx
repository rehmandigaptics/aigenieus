"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const bank = ["Northgate Supplies  1,240.00", "Card settlement  862.50", "R. Osei  300.00", "Brightline Ltd  2,015.00", "Harbour Rent  4,100.00"];
const books = ["Rent, March  4,100.00", "Invoice 881, Northgate  1,240.00", "Invoice 902, Brightline  2,105.00", "Shop sales, 3 March  862.50", "Deposit, R. Osei  300.00"];
/** Row in the bank list to row in the books. */
const pairs = [1, 3, 4, 2, 0];
const odd = 3;
const H = 72;

function Row({ text, lit, bad, side }: { text: string; lit: boolean; bad: boolean; side: "l" | "r" }) {
  const [name, amount] = text.split("  ");
  return (
    <li className={`flex h-[72px] items-center justify-between gap-4 border-b border-gunmetal ${side === "l" ? "pr-3" : "pl-3"}`}>
      <span className={`leading-tight transition-colors duration-500 ${lit ? "" : "text-silver"}`}>{name}</span>
      <span className={`whitespace-nowrap tabular-nums transition-colors duration-500 ${bad ? "text-ultra" : ""}`}>{amount}</span>
    </li>
  );
}

/** Two lists reconcile themselves; one line refuses, and says why. */
export function LedgerMatch() {
  const root = useRef<HTMLDivElement>(null);
  const [answer, setAnswer] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-tie]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 1.1, ease: "power2.inOut", stagger: 0.28, scrollTrigger: { trigger: root.current, start: "top 68%", once: true } });
        gsap.from("[data-ask]", { autoAlpha: 0, y: 30, duration: 1, ease: "expo.out", delay: 2.1, scrollTrigger: { trigger: root.current, start: "top 68%", once: true } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="grid gap-x-0 max-sm:text-sm sm:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_16vw_minmax(0,1fr)] lg:text-xl">
        <div>
          <h3 className="pb-4 text-lg text-steel">Bank statement</h3>
          <ul>
            {bank.map((b, i) => (
              <Row key={b} text={b} side="l" lit bad={i === odd && !answer} />
            ))}
          </ul>
        </div>
        <svg viewBox={`0 0 200 ${H * 5}`} preserveAspectRatio="none" className="mt-[2.9rem] hidden h-[360px] w-full sm:block" aria-hidden="true">
          {pairs.map((to, from) => {
            const y1 = from * H + H / 2;
            const y2 = to * H + H / 2;
            return <path key={from} data-tie d={`M0 ${y1}C100 ${y1} 100 ${y2} 200 ${y2}`} pathLength={1} strokeDasharray={1} fill="none" strokeWidth="3" className={`transition-[stroke] duration-500 ${from === odd && !answer ? "stroke-ultra" : "stroke-volt"}`} />;
          })}
        </svg>
        <div className="max-sm:mt-10">
          <h3 className="pb-4 text-lg text-steel sm:pl-3">Your books</h3>
          <ul>
            {books.map((b, i) => (
              <Row key={b} text={b} side="r" lit bad={i === pairs[odd] && !answer} />
            ))}
          </ul>
        </div>
      </div>
      <div data-ask className="mt-12 grid gap-6 border-l-4 border-ultra bg-graphite p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:p-9">
        <div aria-live="polite">
          <p className="text-xl font-semibold tracking-tight lg:text-2xl">{answer ?? "Brightline paid 90.00 less than invoice 902."}</p>
          <p className="mt-2 max-w-2xl text-silver">{answer ? "Recorded with your name, the time and the two documents. An auditor can follow it later." : "The 0 and the 1 look swapped, which is a common typing slip. Four lines matched, and this one needs you."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {answer ? (
            <button type="button" onClick={() => setAnswer(null)} className="rounded-full border border-steel/50 px-6 py-3 transition-colors hover:border-frost">
              Undo
            </button>
          ) : (
            <>
              <button type="button" onClick={() => setAnswer("Query sent to Brightline.")} className="rounded-full bg-volt px-6 py-3 text-white transition-colors hover:bg-frost hover:text-void">
                Ask Brightline
              </button>
              <button type="button" onClick={() => setAnswer("Marked for correction in the books.")} className="rounded-full border border-steel/50 px-6 py-3 transition-colors hover:border-frost">
                Correct the invoice
              </button>
            </>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm text-steel">Sample entries. The names and amounts are invented.</p>
    </div>
  );
}
