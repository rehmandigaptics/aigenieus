import { Reveal } from "@/components/page/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

type Side = { title: string; items: string[] };

/** Draws the line between what the system does and what stays with people. */
export function Boundary({ heading, does, stays }: { heading: string; does: Side; stays: Side }) {
  return (
    <section className="gutter py-28 lg:py-44">
      <SplitReveal className="display type-xl max-w-[14ch]">{heading}</SplitReveal>
      <div className="mt-14 grid lg:mt-24 lg:grid-cols-2">
        {[does, stays].map((side, i) => (
          <div key={side.title} className={i ? "max-lg:mt-14 lg:border-l-2 lg:border-volt lg:pl-[4vw]" : "lg:pr-[4vw]"}>
            <h3 className={`text-xl font-semibold ${i ? "" : "text-steel"}`}>{side.title}</h3>
            <Reveal as="ul" className="mt-6">
              {side.items.map((item) => (
                <li key={item} className={`border-b border-gunmetal py-4 text-[clamp(1.25rem,1.9vw,2rem)] font-medium leading-tight tracking-[-0.025em] ${i ? "" : "text-silver"}`}>
                  {item}
                </li>
              ))}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
