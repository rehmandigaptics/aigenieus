import { LitText } from "@/components/page/LitText";
import { Reveal } from "@/components/page/Reveal";

const BLUE = "#2f6bff";
const LINE = "#7d95d6";

/** Many things could be asked for. Two are. */
function Least() {
  return (
    <>
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c, on: (r === 0 && c === 0) || (r === 1 && c === 2) }))).map(({ r, c, on }) => (
        <rect key={`${r}${c}`} x={21 + c * 41} y={21 + r * 41} width="33" height="33" rx="8" fill={on ? BLUE : "none"} stroke={on ? BLUE : LINE} strokeWidth="1.6" strokeDasharray={on ? undefined : "4 4"} />
      ))}
    </>
  );
}

/** A record that thins out and is gone. */
function Brief() {
  return (
    <>
      {[1, 0.55, 0.28, 0.12].map((o, i) => (
        <rect key={o} x={19 + i * 32} y="40" width="25" height="80" rx="8" fill={BLUE} opacity={o} />
      ))}
    </>
  );
}

/** What belongs to the school stays inside the ring. The model outside gets nothing. */
function Apart() {
  return (
    <>
      <circle cx="66" cy="92" r="47" fill="none" stroke="#f1f4f8" strokeWidth="3" />
      <circle cx="66" cy="92" r="19" fill={BLUE} />
      <circle cx="129" cy="33" r="16" fill="none" stroke={LINE} strokeWidth="1.8" strokeDasharray="4 4" />
    </>
  );
}

const promises = [
  { Art: Least, title: "We collect the least we can", body: "If a tool works without a detail, we don’t ask for it." },
  { Art: Brief, title: "We keep it briefly", body: "Once the job is done, there’s no reason to hold on to it." },
  { Art: Apart, title: "We never train public models with it", body: "A student’s work stays a student’s work." },
];

/** How student data is treated: one statement, then the three promises inside it. */
export function DataPromise() {
  return (
    <section className="gutter grid gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[5vw] lg:py-36">
      <div className="lg:self-center">
        <LitText as="h2" className="text-[clamp(2.3rem,4.6vw,5.4rem)] !leading-[0.98]">Young people’s data deserves extra care</LitText>
      </div>
      <Reveal as="ul" className="grid gap-4 lg:gap-5">
        {promises.map(({ Art, title, body }) => (
          <li key={title} className="flex items-center gap-5 rounded-2xl bg-graphite p-5 sm:gap-8 sm:p-7 xl:gap-10 xl:p-9">
            <svg viewBox="0 0 160 160" className="w-24 shrink-0 blue rounded-xl sm:w-36 xl:w-40" aria-hidden="true">
              <Art />
            </svg>
            <div>
              <h3 className="display text-[clamp(1.3rem,2vw,2.3rem)] !leading-[1.05]">{title}</h3>
              <p className="mt-3 max-w-md text-balance text-base leading-snug text-silver sm:text-lg">{body}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
