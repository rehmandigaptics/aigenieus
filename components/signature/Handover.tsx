"use client";

import { useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";

const names = ["Source code", "Designs", "Documentation", "Test cases", "Prompts and settings", "Your data"];
const notes = [
  "The full repository with its history, moved into your own account.",
  "Every screen and component, in files your own designers can edit.",
  "How it works, how to run it and what to do when something breaks.",
  "The examples we check against, so the next change can be checked too.",
  "The instructions the model follows, written in plain language.",
  "Yours from the first day. Export all of it whenever you like.",
];

const row = (on: boolean) =>
  `relative flex min-h-14 items-center border-t border-gunmetal py-3 text-left text-lg font-medium leading-tight transition-colors duration-300 before:absolute before:inset-x-0 before:-top-px before:h-0.5 before:origin-left before:bg-volt before:transition-transform before:duration-700 before:ease-out-expo motion-reduce:before:transition-none lg:min-h-0 lg:py-4 lg:text-xl ${on ? "text-frost" : "text-steel before:scale-x-0 hover:text-frost"}`;
const late = (i: number) => ({ "--d": `${0.08 * i}s` }) as React.CSSProperties;

function Code() {
  const lines: [string, string][] = [
    ["// Suggest a part for this fault", "text-steel"],
    ["export async function suggest(photo) {", "text-frost"],
    ["  const cases = await similarRepairs(photo);", "text-silver"],
    ["  const part = bestMatch(cases);", "text-silver"],
    ["", ""],
    ["  // Unsure? Ask the engineer.", "text-steel"],
    ["  if (part.sure < limits.ask) return ask(part);", "text-[#8fb0ff]"],
    ["  return part;", "text-silver"],
    ["}", "text-frost"],
  ];
  return (
    <ol className="space-y-2 font-mono text-[clamp(0.6rem,2.75vw,1rem)] leading-relaxed lg:space-y-3.5 lg:text-[1.05rem]">
      {lines.map(([text, tone], i) => (
        <li key={i} className="fade-in flex gap-3 sm:gap-7" style={late(i)}>
          <span aria-hidden="true" className="w-3 shrink-0 text-right text-[#7f8dbb] sm:w-4">{i + 1}</span>
          <span className={`whitespace-pre ${tone}`}>{text || " "}</span>
        </li>
      ))}
    </ol>
  );
}

function Designs() {
  return (
    <div className="grid h-full grid-cols-[3fr_2fr] gap-4 sm:gap-6">
      <div className="fade-in relative flex flex-col rounded-xl border border-volt p-4 sm:p-6">
        {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((c) => (
          <span key={c} className={`absolute size-2 border border-volt bg-white ${c}`} />
        ))}
        <p className="font-semibold">Pump 4, leaking</p>
        <svg viewBox="0 0 240 110" className="mt-4 w-full rounded-lg bg-gunmetal max-sm:h-36" preserveAspectRatio="xMidYMid slice">
          <path d="M0 55h84M156 55h84" stroke="#9fb0dc" strokeWidth="16" />
          <circle cx="120" cy="55" r="33" fill="none" stroke="#9fb0dc" strokeWidth="8" />
          <circle cx="120" cy="55" r="14" fill="none" stroke="#fff" strokeWidth="4" />
          <rect x="130" y="60" width="36" height="36" rx="4" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="5 4" />
        </svg>
        <p className="mt-4 flex flex-wrap justify-between gap-x-3 rounded-lg bg-gunmetal px-4 py-3 text-sm">
          <span className="font-semibold">Seal kit B</span>
          <span className="text-silver">In your van</span>
        </p>
        <span className="mt-auto block rounded-full bg-volt py-2.5 text-center text-sm font-medium text-white sm:text-base">Use this part</span>
      </div>
      <div className="flex flex-col justify-between gap-4">
        <div className="fade-in" style={late(3)}>
          <p className="mb-3 text-sm text-steel">Colours</p>
          <div className="flex -space-x-2">
            {["#2f6bff", "#ffffff", "#9fb0dc", "#2a3c7a"].map((c) => (
              <span key={c} className="size-9 rounded-full border-2 border-void sm:size-11" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="fade-in" style={late(5)}>
          <p className="text-sm text-steel">Type</p>
          <p className="display mt-1 text-5xl sm:text-7xl">Aa</p>
        </div>
        <div className="fade-in space-y-2.5" style={late(7)}>
          <p className="text-sm text-steel">Buttons</p>
          <span className="block h-8 rounded-full bg-volt" />
          <span className="block h-8 rounded-full border border-steel" />
        </div>
      </div>
    </div>
  );
}

function Docs() {
  return (
    <div className="grid gap-6 sm:grid-cols-[10rem_1fr] sm:gap-10">
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-steel sm:block sm:space-y-4 lg:space-y-6 lg:text-lg">
        {["Overview", "Running it", "When it breaks", "Making changes"].map((t, i) => (
          <li key={t} className={`fade-in ${i === 2 ? "font-medium text-frost" : ""}`} style={late(i)}>
            {t}
          </li>
        ))}
      </ul>
      <div className="fade-in" style={late(3)}>
        <p className="text-2xl font-semibold tracking-tight lg:text-3xl">When it breaks</p>
        <ol className="mt-6 space-y-5 text-silver lg:mt-8 lg:space-y-7 lg:text-lg">
          {["Check the status page. It names the part that stopped.", "Switch to manual. Engineers can carry on without suggestions.", "Restart the service, then replay the jobs that waited."].map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gunmetal text-sm font-semibold text-frost">{i + 1}</span>
              <span className="leading-snug">{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Tests() {
  return (
    <ul>
      {["Clear photo of a worn seal", "Blurred photo taken in the dark", "Part that is out of stock", "Two faults in one picture", "Photo of something else entirely"].map((t, i) => (
        <li key={t} className="fade-in flex items-center gap-4 border-b border-gunmetal py-4 last:border-0 lg:py-5 lg:text-lg" style={late(i * 1.5)}>
          <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="#2f6bff" />
            <path d="m7 12.5 3.5 3.5L17 9" pathLength={1} className="draw" style={late(i * 1.5 + 4)} fill="none" stroke="#fff" strokeWidth="2.2" />
          </svg>
          <span className="grow">{t}</span>
          <span className="text-sm text-steel max-sm:hidden">{["Suggests seal", "Asks again", "Offers another", "Lists both", "Says so"][i]}</span>
        </li>
      ))}
    </ul>
  );
}

function Prompts() {
  return (
    <div className="flex h-full flex-col justify-between gap-10">
      <p className="fade-in max-w-xl text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
        You help engineers find the right part. Suggest <mark className="rounded bg-volt/35 px-1.5 text-frost">one part at a time</mark> and say <mark className="rounded bg-volt/35 px-1.5 text-frost">how sure you are</mark>. If the photo is unclear, ask for another. Never order anything yourself.
      </p>
      <dl className="grid gap-6 sm:grid-cols-2 sm:gap-10">
        {[
          ["Ask a person when below", "80% sure", "80%"],
          ["Similar repairs to compare", "Up to 3", "30%"],
        ].map(([k, v, w], i) => (
          <div key={k} className="fade-in" style={late(4 + i * 2)}>
            <div className="flex justify-between gap-3">
              <dt className="text-steel">{k}</dt>
              <dd className="shrink-0 font-semibold">{v}</dd>
            </div>
            <span className="mt-3 block h-1.5 rounded-full bg-gunmetal">
              <span className="block h-full rounded-full bg-volt" style={{ width: w }} />
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Data() {
  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <table className="w-full text-left">
        <thead className="text-sm text-steel">
          <tr>
            {["Machine", "Fault", "Part fitted"].map((h) => (
              <th key={h} className="border-b border-gunmetal pb-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ["Pump 4", "Leaking", "Seal kit B"],
            ["Fan 2", "Noisy", "Bearing"],
            ["Pump 1", "Leaking", "Seal kit A"],
            ["Lift 3", "Slow door", "Door belt"],
          ].map((r, i) => (
            <tr key={r[0]} className="fade-in" style={late(i * 1.5)}>
              {r.map((c, j) => (
                <td key={c} className={`border-b border-gunmetal py-3.5 pr-3 lg:py-4 lg:text-lg ${j ? "text-silver" : "font-medium"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fade-in flex items-center gap-3 text-silver" style={late(8)}>
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#8fb0ff]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
        </svg>
        Exports to a spreadsheet or straight into your next system
      </p>
    </div>
  );
}

const views = [Code, Designs, Docs, Tests, Prompts, Data];

/** Everything a client keeps, opened one item at a time. */
export function Handover() {
  const [active, setActive] = useState(0);
  const View = views[active];
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[6vw]">
      <div className="flex flex-col justify-between gap-10 lg:gap-14">
        <div>
          <h2 className="display text-[clamp(2.2rem,3.7vw,4.4rem)]">What you own at the end</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-silver">If you ever want to carry on without us, you can. We write the handover as we go, so it’s never a surprise.</p>
        </div>
        <TabList id="own" label="Choose something you own" items={names} active={active} onSelect={setActive} className="grid grid-cols-2 gap-x-5 lg:grid-cols-1" itemClassName={row} />
      </div>
      <TabPanel id="own" active={active} className="blue flex min-h-[38rem] flex-col overflow-hidden rounded-2xl shadow-[0_40px_90px_-40px_rgb(11_20_48/0.65)] lg:min-h-[38rem]">
        <div className="flex items-center justify-between gap-4 border-b border-gunmetal px-5 py-4 sm:px-8 lg:px-10">
          <h3 className="text-lg font-semibold">{names[active]}</h3>
          <span className="text-sm text-steel">Example</span>
        </div>
        <div key={active} className="grow overflow-x-auto px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <View />
        </div>
        <p key={`n${active}`} className="fade-in border-t border-gunmetal px-5 py-5 text-lg leading-snug sm:px-8 lg:px-10 lg:py-7 lg:text-xl">
          {notes[active]}
        </p>
      </TabPanel>
    </div>
  );
}
