import { LitText } from "@/components/page/LitText";
import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const GROUND = 396;

type HouseProps = { x: number; w: number; h: number; roof: number; fits?: boolean; lit?: boolean };

const houses: HouseProps[] = [
  { x: 40, w: 170, h: 130, roof: 70 },
  { x: 262, w: 200, h: 158, roof: 84, fits: true },
  { x: 540, w: 160, h: 120, roof: 66 },
  { x: 790, w: 220, h: 170, roof: 92, fits: true, lit: true },
  { x: 1096, w: 166, h: 138, roof: 72 },
  { x: 1318, w: 204, h: 150, roof: 86, fits: true },
  { x: 1588, w: 176, h: 126, roof: 70 },
];

const trees = [[236, 26], [498, 32], [738, 24], [1052, 34], [1290, 22], [1556, 28]];

function House({ x, w, h, roof, fits, lit }: HouseProps) {
  const top = GROUND - h;
  const pane = w * 0.2;
  const glass = lit ? "#ffdc96" : "#101d45";
  const line = lit ? "#5f7fd6" : "#2b407f";
  const mid = x + w / 2;
  return (
    <g stroke={line} strokeWidth="1.6" strokeLinejoin="round">
      <path d={`M${x + w * 0.72} ${top - roof * 0.2}v${-roof * 0.72}h${w * 0.11}v${roof * 0.95}z`} fill="#14224e" />
      <rect x={x} y={top} width={w} height={h} fill={lit ? "#22366f" : "#111d44"} />
      <path d={`M${x - 14} ${top}L${mid} ${top - roof}L${x + w + 14} ${top}z`} fill={lit ? "#182858" : "#0c1636"} />
      {[0.14, 0.4, 0.66].map((f) => (
        <g key={f}>
          <rect x={x + w * f} y={top + h * 0.16} width={pane} height={h * 0.25} rx="2" fill={glass} />
          <path d={`M${x + w * f + pane / 2} ${top + h * 0.16}v${h * 0.25}`} />
        </g>
      ))}
      <rect x={x + w * 0.4} y={GROUND - h * 0.42} width={pane} height={h * 0.42} rx="2" fill={lit ? "#2f6bff" : "#18285a"} />
      {[0.1, 0.68].map((f) => (
        <rect key={f} x={x + w * f} y={GROUND - h * 0.4} width={w * 0.23} height={h * 0.25} rx="2" fill={glass} />
      ))}
      {fits && (
        <g stroke="none" transform={`translate(${mid} ${top - roof - 36})`}>
          <circle r="19" fill="#2f6bff" />
          <path d="m-8 .5 5.5 5.5L8-5.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function Street() {
  return (
    <svg viewBox="0 0 1800 420" preserveAspectRatio="xMidYMax slice" className="block h-64 w-full sm:h-80 lg:h-[23.3vw]" aria-hidden="true">
      <defs>
        <radialGradient id="home-glow">
          <stop offset="0" stopColor="#ffdc96" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffdc96" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="900" cy="300" rx="330" ry="230" fill="url(#home-glow)" />
      {trees.map(([x, r]) => (
        <g key={x}>
          <path d={`M${x} ${GROUND}v${-r * 2}`} stroke="#22356f" strokeWidth="5" />
          <ellipse cx={x} cy={GROUND - r * 2.6} rx={r} ry={r * 1.45} fill="#13234f" stroke="#263c7c" strokeWidth="1.6" />
        </g>
      ))}
      {houses.map((h) => (
        <House key={h.x} {...h} />
      ))}
      <rect y={GROUND} width="1800" height="24" fill="#070d20" />
      <path d="M800 396h200l70 24H730z" fill="#ffdc96" opacity="0.22" />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-volt" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

const card = "flex flex-col justify-between gap-10 rounded-2xl p-6 sm:p-8 xl:p-10";

/** Three homes fit the search. One has the light on. Then, how applicants and listings are treated. */
export function StreetAtDusk() {
  return (
    <section className="relative bg-void py-24 lg:py-36">
      <div className="gutter">
        <div className="blue overflow-hidden rounded-3xl">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,3fr)] lg:p-[3.5vw]">
            <LitText as="h2" className="max-w-[25ch] text-[clamp(1.9rem,3.6vw,4.4rem)] !leading-[1.04]">Software can find a buyer three bedrooms and a garden. Your agent knows they’ll choose the one with the light.</LitText>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg lg:flex-col lg:justify-self-end">
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="size-4 rounded-full bg-volt" /> Fits the search
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="size-4 rounded-full bg-[#ffdc96]" /> Feels like home
              </li>
            </ul>
          </div>
          <Street />
        </div>

        <SplitReveal className="display mt-24 text-[clamp(2.1rem,4vw,4.8rem)] lg:mt-36">Fair by design</SplitReveal>
        <Reveal className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
          <div className={`${card} bg-graphite`}>
            <div aria-hidden="true" className="rounded-xl bg-gunmetal/60 p-5 sm:p-6">
              <p className="font-semibold">An example application</p>
              <ul className="mt-4 grid gap-3 text-silver">
                {["Identity", "Proof of income", "References"].map((d) => (
                  <li key={d} className="flex items-center justify-between gap-4">
                    {d} <Tick />
                  </li>
                ))}
                <li className="flex items-center justify-between gap-4">
                  Score <span className="rounded-full border border-dashed border-steel px-3 py-0.5 text-base">We don’t give one</span>
                </li>
              </ul>
              <p className="mt-5 rounded-lg bg-volt px-4 py-3 font-semibold text-white">Passed to a person</p>
            </div>
            <div>
              <h3 className="display text-[clamp(1.5rem,2.2vw,2.5rem)] !leading-[1.05]">People aren’t ranked</h3>
              <p className="mt-4 max-w-xl text-lg leading-snug text-silver">Housing decisions change lives, so our systems don’t score or rank the people who apply. They collect what’s needed and pass it to a person.</p>
            </div>
          </div>
          <div className={`day ${card}`}>
            <div aria-hidden="true" className="flex flex-1 flex-col rounded-xl bg-white p-5 sm:p-6">
              <p className="font-semibold">A listing</p>
              <div className="my-auto grid gap-5 py-4 leading-snug">
                {[["Perfect for a young couple", "Two bedrooms and a study"], ["Flooded with sun all day", "South-facing living room"]].map(([was, now]) => (
                  <div key={was} className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    <span className="text-steel line-through">{was}</span>
                    <span className="flex items-start justify-between gap-4 font-semibold">
                      {now} <Tick />
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-base text-steel">Example wording</p>
            </div>
            <div>
              <h3 className="display text-[clamp(1.5rem,2.2vw,2.5rem)] !leading-[1.05]">Words are checked</h3>
              <p className="mt-4 max-w-xl text-lg leading-snug text-silver">Listings are checked for wording that could exclude someone, and descriptions stick to what the survey supports.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
