import { LitText } from "@/components/page/LitText";
import { Reveal } from "@/components/page/Reveal";

const parts = ["Reads the inbox", "Drafts a reply", "Waits for a yes", "Files the record"];

const looks = [
  { title: "First look", update: "It’s rough, but it runs. Have a play with it.", tone: "bg-graphite", row: "bg-white/10", empty: "border-white/20" },
  { title: "A little later", update: "It writes now. Tell us where it sounds wrong.", tone: "bg-gunmetal", row: "bg-white/10", empty: "border-white/20" },
  { title: "Later still", update: "Nothing goes out until you say yes.", tone: "blue", row: "bg-white/10", empty: "border-white/25" },
  { title: "In daily use", update: "All four parts are live. Here’s what we’d add next.", tone: "day", row: "bg-white", empty: "border-black/20" },
];

/** The same small tool, seen four times. Each visit it does one thing more, and a note says so first. */
export function WorkingEarly() {
  return (
    <section className="gutter py-24 lg:py-36">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <LitText as="h2" className="max-w-[20ch] text-[clamp(2.1rem,4vw,4.8rem)]">You’ll see something working early, and something new regularly</LitText>
        <p className="max-w-sm text-balance text-lg text-silver lg:self-end lg:text-xl">If you ever have to ask how it’s going, we’ve slipped.</p>
      </div>
      <Reveal as="ol" className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
        {looks.map((look, stage) => (
          <li key={look.title} className={`flex flex-col gap-7 rounded-2xl p-6 2xl:p-8 ${look.tone}`}>
            <h3 className="display text-[clamp(1.5rem,1.9vw,2.2rem)] !leading-[1.05]">{look.title}</h3>
            <ul className="grid gap-2">
              {parts.map((part, i) =>
                i > stage ? (
                  <li key={part} aria-hidden="true" className={`min-h-12 rounded-xl border border-dashed ${look.empty}`} />
                ) : (
                  <li key={part} className={`flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-2 leading-tight ${i === stage ? "bg-volt font-semibold text-white" : look.row}`}>
                    {part}
                    {i === stage ? (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.9rem] text-[#0b1430]">New</span>
                    ) : (
                      <svg viewBox="0 0 24 24" className="size-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5 9.5 17 19 7.5" />
                      </svg>
                    )}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-auto flex items-end gap-3">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0b1430]">
                <svg viewBox="0 0 40 40" className="size-5">
                  <path d="M31.3 11.5A14 14 0 1 0 34 20" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
                  <circle cx="20" cy="20" r="5.5" fill="#2f6bff" />
                </svg>
              </span>
              <p className={`flex-1 rounded-2xl rounded-bl-md px-4 py-3 leading-snug ${look.row}`}>{look.update}</p>
            </div>
          </li>
        ))}
      </Reveal>
      <p className="mt-5 text-base text-steel">An example project</p>
    </section>
  );
}
