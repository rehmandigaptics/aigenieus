import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/page/Reveal";
import { images, type ImageKey } from "@/lib/images";
import { industryLinks } from "@/lib/site";

const BLUE = "#2f6bff";

function Tick({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-7 shrink-0 place-items-center rounded-full bg-volt text-white ${className}`}>
      <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden="true">
        <path d="m2.5 6.3 2.4 2.4L9.6 3.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Three jobs at the front desk. The clinical one waits for a person. */
function Desk() {
  const rows = [
    ["Referral letter", "Sent to the right team"],
    ["Visit notes", "Drafted, waiting for the doctor"],
    ["Friday’s appointments", "Confirmed"],
  ];
  return (
    <div className="w-full max-w-[31rem] space-y-2.5">
      {rows.map(([job, state], i) => (
        <div key={job} className={`tile flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 sm:px-5 ${i === 1 ? "xl:translate-x-8" : ""}`}>
          <span>
            <span className="block font-semibold leading-snug">{job}</span>
            <span className="block text-base leading-snug opacity-70">{state}</span>
          </span>
          {i === 1 ? <span className="size-7 shrink-0 rounded-full border-2 border-dashed border-volt" /> : <Tick />}
        </div>
      ))}
    </div>
  );
}

/** A late message, and a viewing in the diary. */
function Viewing() {
  return (
    <div className="w-full max-w-sm">
      <p className="tile w-fit rounded-2xl rounded-bl-sm px-4 py-3">Can I see it on Saturday?</p>
      <p className="ml-auto mt-2.5 w-fit rounded-2xl rounded-br-sm bg-volt px-4 py-3 text-white">You can. Half past ten?</p>
      <div className="mt-5 grid grid-cols-4 gap-2 text-center">
        {["Thu", "Fri", "Sat", "Sun"].map((day) => (
          <div key={day} className={`rounded-xl py-3 ${day === "Sat" ? "bg-[#0b1430] text-white" : "tile"}`}>
            <span className="block text-base font-medium">{day}</span>
            <span className={`block text-sm ${day === "Sat" ? "" : "opacity-60"}`}>{day === "Sat" ? "10:30" : "Free"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** One loop, from the first question to the parcel that comes back. */
function Loop() {
  const stops = [
    ["Question", "left-[22%] top-0"],
    ["Order", "left-[78%] top-0"],
    ["Delivery", "left-[78%] top-full"],
    ["Return", "left-[22%] top-full"],
  ];
  return (
    <div className="relative my-6 h-40 w-full max-w-sm">
      <svg viewBox="0 0 384 160" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <rect x="1" y="1" width="382" height="158" rx="79" fill="none" stroke={BLUE} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {stops.map(([name, at]) => (
        <span key={name} className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0b1430] px-4 py-2 text-base font-medium text-white sm:px-5 ${at}`}>
          {name}
        </span>
      ))}
      <svg viewBox="0 0 64 64" className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <path d="M32 6 56 18v28L32 58 8 46V18Z" fill={BLUE} />
        <path d="M8 18 32 30l24-12M32 30v28M20 12l24 12" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Two records side by side. The pair that disagrees is the one you see. */
function Matching() {
  const rows = [
    ["1,240.00", "1,240.00"],
    ["86.40", "86.40"],
    ["318.50", "381.50"],
  ];
  return (
    <div className="w-full max-w-[34rem]">
      <div className="mb-3 grid grid-cols-[1fr_3.5rem_1fr] text-base text-silver">
        <span>Statement</span>
        <span className="col-start-3">Invoice</span>
      </div>
      {rows.map(([a, b]) => {
        const same = a === b;
        return (
          <div key={a} className="mb-2.5 grid grid-cols-[1fr_3.5rem_1fr] items-center text-lg font-semibold tabular-nums">
            <span className={`rounded-xl px-4 py-3 ${same ? "bg-gunmetal text-silver" : "tile"}`}>{a}</span>
            <span className="relative grid h-full place-items-center">
              <span className={`absolute inset-x-0 top-1/2 border-t-2 ${same ? "border-volt" : "border-dashed border-white/60"}`} />
              {same ? <Tick className="relative" /> : <span className="relative grid size-7 place-items-center rounded-full bg-white text-base text-[#050608]">?</span>}
            </span>
            <span className={`rounded-xl px-4 py-3 ${same ? "bg-gunmetal text-silver" : "tile"}`}>{b}</span>
          </div>
        );
      })}
    </div>
  );
}

/** One lesson, prepared at three levels. */
function Lesson() {
  const levels = [
    ["Simpler", [90, 60], "rotate-[-4deg]"],
    ["As planned", [92, 78, 86, 54], "-translate-y-4"],
    ["Stretch", [92, 84, 90, 76, 88, 62], "rotate-[4deg]"],
  ] as const;
  return (
    <div className="grid w-full max-w-[36rem] grid-cols-3 gap-2.5 pt-4 sm:gap-5">
      {levels.map(([name, lines, turn], i) => (
        <div key={name} className={`h-52 rounded-xl p-3 shadow-[0_18px_40px_-22px_rgb(5_6_8/0.6)] sm:p-5 ${i === 1 ? "bg-volt text-white" : "bg-white text-[#050608]"} ${turn}`}>
          <span className="block whitespace-nowrap text-sm font-semibold tracking-tight sm:text-lg">{name}</span>
          <span className={`mt-4 block ${i ? "space-y-2.5" : "space-y-4"}`}>
            {lines.map((w, n) => (
              <span key={n} className={`block rounded-full bg-current opacity-25 ${i ? "h-1.5" : "h-3"}`} style={{ width: `${w}%` }} />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Ten years of files, asked one plain question. */
function Search() {
  return (
    <div className="w-full max-w-sm">
      <p className="flex items-center gap-3 rounded-full border-2 border-volt px-5 py-3 font-medium">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </svg>
        Who pays if it’s late?
      </p>
      {[
        ["Supply agreement", "Page 14"],
        ["Distribution terms", "Page 6"],
      ].map(([file, page], i) => (
        <div key={file} className="tile mt-2.5 rounded-xl px-5 py-3.5">
          <p className="flex justify-between gap-3">
            <span className="font-semibold">{file}</span>
            <span className="whitespace-nowrap opacity-70">{page}</span>
          </p>
          <span className={`mt-2.5 block h-2 rounded-full ${i ? "w-1/2 bg-current opacity-20" : "w-4/5 bg-volt"}`} />
        </div>
      ))}
    </div>
  );
}

const TILE_WHITE = "[&_.tile]:bg-white [&_.tile]:text-[#050608]";
const TILE_PALE = "[&_.tile]:bg-[#e9eef6] [&_.tile]:text-[#050608]";
const white = `bg-white ${TILE_PALE}`;

/** In the order of `industryLinks`. A card takes its directory photograph as its ground once there is one. */
const cards: { photo: ImageKey; look: string; span: string; Art: () => React.ReactNode; text: string }[] = [
  { photo: "dirHealthcare", look: `blue ${TILE_WHITE}`, span: "lg:col-span-7", Art: Desk, text: "Referrals sorted, notes drafted and appointments confirmed, with every clinical decision left to clinicians." },
  { photo: "dirRealEstate", look: white, span: "lg:col-span-5", Art: Viewing, text: "Enquiries answered at any hour, viewings arranged and paperwork chased, so agents can spend the day with people." },
  { photo: "dirEcommerce", look: white, span: "lg:col-span-5", Art: Loop, text: "Product questions, stock and returns handled in one flow, from the first click to the parcel that comes back." },
  { photo: "dirFinance", look: `night ${TILE_WHITE}`, span: "lg:col-span-7", Art: Matching, text: "Statements matched and documents checked, with a trail that shows how each figure was reached." },
  { photo: "dirEducation", look: "brushed [--color-silver:#c6ccd5]", span: "lg:col-span-7", Art: Lesson, text: "Lesson materials adapted, admin reduced and student questions answered, with teachers in charge of teaching." },
  { photo: "dirProfessional", look: white, span: "lg:col-span-5", Art: Search, text: "Past work made searchable, documents compared and time recorded, without confidential files leaving your control." },
];

/** Six trades, each shown doing one everyday job. */
export function IndustryCards() {
  return (
    <Reveal as="ul" className="grid gap-4 lg:grid-cols-12 lg:gap-5">
      {industryLinks.map((item, i) => {
        const { photo, look, span, Art, text } = cards[i];
        const shot = images[photo];
        return (
          <li key={item.href} className={span}>
            <Link href={item.href} className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-[clamp(1.75rem,2.4vw,2.75rem)] ${shot ? `night ${TILE_WHITE}` : look}`}>
              {shot && (
                <>
                  <Image src={shot.src} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" style={{ objectPosition: shot.focus }} className="object-cover" />
                  <span className="absolute inset-0 bg-linear-to-t from-[#050608] via-[#050608]/65 to-[#050608]/35" />
                </>
              )}
              <div aria-hidden="true" className="relative flex min-h-64 grow items-center justify-center transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 motion-reduce:transform-none lg:min-h-80">
                <Art />
              </div>
              <div className="relative mt-8 flex items-end justify-between gap-6">
                <div>
                  <h3 className="display text-[clamp(1.7rem,2.7vw,3.2rem)] !leading-none">
                    {item.label}
                  </h3>
                  <p className="mt-3 max-w-[27rem] text-lg leading-snug opacity-80">{text}</p>
                </div>
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full border border-current/30 transition-colors duration-300 group-hover:border-volt group-hover:bg-volt group-hover:text-white lg:size-14">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </Reveal>
  );
}
