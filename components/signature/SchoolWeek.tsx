import { Reveal } from "@/components/page/Reveal";
import { Shot } from "@/components/page/Shot";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { images } from "@/lib/images";

const MOON = "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z";
const SUN = "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4";
const FLAG = "M6 21V4h12l-3 4.5 3 4.5H6";

const Bar = ({ w }: { w: string }) => <span className={`block h-2 rounded-full bg-current opacity-20 ${w}`} />;

/** A worksheet with two gentle changes suggested. */
function Worksheet() {
  return (
    <div className="relative mx-auto w-full max-w-72 pb-5">
      <div className="space-y-3 rounded-xl bg-white p-5 text-[#050608]">
        <p className="font-semibold">Fractions, part two</p>
        <Bar w="w-full" />
        <span className="block h-2 w-4/5 rounded-full bg-volt" />
        <Bar w="w-11/12" />
        <span className="block h-2 w-2/3 rounded-full bg-volt" />
        <Bar w="w-3/4" />
        <span className="block h-3" />
      </div>
      <p className="absolute bottom-0 right-3 rounded-full bg-volt px-4 py-2 text-base font-medium text-white">Simpler wording</p>
    </div>
  );
}

/** Three messages. The one that matters goes to a person. */
function Messages() {
  return (
    <ul className="mx-auto w-full max-w-72 space-y-2">
      {[
        ["Off sick today", "Recorded"],
        ["Dentist at ten", "Recorded"],
        ["Worried about a friend", "Sent to a person"],
      ].map(([text, state], i) => (
        <li key={text} className={`rounded-xl px-4 py-2.5 leading-snug ${i === 2 ? "bg-volt text-white" : "bg-[#e9eef6]"}`}>
          <span className="block font-medium">{text}</span>
          <span className={`block text-base ${i === 2 ? "" : "opacity-65"}`}>{state}</span>
        </li>
      ))}
    </ul>
  );
}

/** A hint that hands the thinking back. */
function Hint() {
  return (
    <div className="mx-auto w-full max-w-72 leading-snug">
      <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-white px-4 py-3 text-[#050608]">I’m stuck on question four</p>
      <p className="mt-2.5 w-11/12 rounded-2xl rounded-bl-sm bg-volt px-4 py-3 text-white">You’re close. What happens if you halve both sides?</p>
    </div>
  );
}

/** Notes in, a draft out, a teacher’s pen last. */
function Report() {
  return (
    <div className="mx-auto w-full max-w-72">
      <p className="w-fit rounded-xl bg-[#0b1430] px-4 py-3 leading-snug text-white">Quieter in groups. Great in the lab.</p>
      <div className="relative -mt-1.5 ml-6 space-y-3 rounded-xl bg-white p-5">
        <p className="flex items-center justify-between font-semibold">
          Draft comment
          <svg viewBox="0 0 24 24" className="size-5 text-volt" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="m4 20 1-5L16 4l4 4L9 19ZM14 6l4 4" />
          </svg>
        </p>
        <Bar w="w-full" />
        <Bar w="w-11/12" />
        <Bar w="w-1/2" />
      </div>
    </div>
  );
}

/** Each card is lit like its time of day. */
const moments = [
  { when: ["Sunday", "evening"], icon: MOON, look: "blue", Art: Worksheet, body: "Lesson materials adapted for the class you actually have, ready to edit." },
  { when: ["Monday", "morning"], icon: SUN, look: "bg-white text-[#050608]", Art: Messages, body: "Absence messages read, recorded and passed to the right person." },
  { when: ["Wednesday", "night"], icon: MOON, look: "bg-gunmetal", Art: Hint, body: "A student stuck on question four gets a hint, not the answer." },
  { when: ["End", "of term"], icon: FLAG, look: "brushed text-[#050608]", Art: Report, body: "Report comments drafted from the teacher’s own notes, for the teacher to rewrite." },
];

/** Four points in a school week, and what is already done by then. */
export function SchoolWeek() {
  return (
    <section className="py-24 lg:py-36">
      <div className="gutter">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-[6vw]">
          <SplitReveal className="display text-[clamp(2.3rem,4.6vw,5.4rem)]">A lighter week</SplitReveal>
          <p className="max-w-md text-lg text-silver lg:justify-self-end lg:self-end lg:text-xl">Four moments that usually eat into a teacher’s own time. The scenes are examples.</p>
        </div>
        <Reveal as="ul" className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-5 xl:grid-cols-4">
          {moments.map(({ when, icon, look, Art, body }) => (
            <li key={when[0]} className={`flex flex-col rounded-2xl p-6 sm:p-7 2xl:p-8 ${look}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="display text-[clamp(1.75rem,2.15vw,2.6rem)] !leading-none">
                  {when[0]}
                  <br />
                  {when[1]}
                </h3>
                <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </div>
              <div aria-hidden="true" className="flex min-h-72 grow items-center py-8 xl:min-h-80">
                <Art />
              </div>
              <p className="text-lg leading-snug xl:min-h-[6.25rem] 2xl:min-h-0">{body}</p>
            </li>
          ))}
        </Reveal>
        {images.education2 && (
          <div className="relative mt-4 h-[60svh] overflow-hidden rounded-2xl lg:mt-5 lg:h-[80svh]">
            <Shot name="education2" />
          </div>
        )}
      </div>
    </section>
  );
}
