import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Cases } from "@/components/signature/Cases";
import { Handover } from "@/components/signature/Handover";
import { SpecToScreen } from "@/components/signature/SpecToScreen";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/custom-ai-software", "Custom AI software development", "Bespoke AI products and internal tools, designed around how you work and handed over with the code.", "software");

const cases = [
  { title: "Work done standing up", body: "Tools for warehouses, wards and rooftops, where a desk and two free hands are a luxury." },
  { title: "Judgement worth keeping", body: "The knowledge of your most experienced people, turned into something the newest can lean on." },
  { title: "Systems that won’t talk", body: "One screen over five old ones, without replacing what already works." },
];
const layers = [
  { name: "Interface", body: "Screens designed with the people who’ll use them, on the device they’ll have in their hand." },
  { name: "Logic", body: "Your rules, written as ordinary code that can be read, tested and changed." },
  { name: "Intelligence", body: "The right model for each job, behind a layer that lets you swap it for a better one." },
  { name: "Data", body: "Your records, cleaned and connected, with access set person by person." },
  { name: "Foundations", body: "Hosting, backups, monitoring and security, in your cloud account if you prefer." },
];

export default function CustomSoftwarePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="Custom AI software development" title={["Made to fit,", "not to demo"]} intro="Sometimes the way you work is the advantage. Then you need software shaped to it, and people who’ll build it properly." form="frame" />
        <ImageBand name="software" as="pan" />
        <section className="py-24 lg:py-36">
          <div className="gutter">
            <div className="mb-14 grid gap-5 lg:mb-20 lg:grid-cols-2 lg:gap-[6vw]">
              <SplitReveal className="display type-xl max-w-[11ch]">Five sentences became this</SplitReveal>
              <p className="max-w-lg text-lg text-silver lg:self-end lg:text-xl">A good brief is a story about someone doing their job. Here’s a concept for a maintenance team, one sentence at a time.</p>
            </div>
            <SpecToScreen />
          </div>
        </section>
        <Cases look="ladder" ground="day" title="When off the shelf won’t fit" photo="software2" items={cases} />
        <section>
          <h2 className="gutter pb-10 pt-24 text-xl font-semibold lg:pt-36">Solid all the way down</h2>
          <ol>
            {layers.map((l, i) => (
              <li key={l.name} className={`sticky motion-reduce:static ${["bg-[#f1f4f8] text-[#050608]", "brushed text-[#050608]", "blue", "bg-[#1d2027] text-white", "bg-[#0e1014] text-white"][i]}`} style={{ top: `${i * 5.5}rem` }}>
                <div className="gutter grid content-between gap-8 py-6 lg:min-h-[52vh] lg:grid-cols-[1fr_26rem] lg:pb-12 lg:pt-5">
                  <h3 className="display text-[clamp(2rem,3.6vw,3.9rem)] lg:col-span-2">{l.name}</h3>
                  <p className="max-w-md text-xl leading-snug lg:col-start-2 lg:text-2xl">{l.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="day gutter py-20 lg:py-36">
          <Handover />
        </section>
        <NextPage form="frame" ground="blue" title="Tell us the story" body="Who’s doing the job, what gets in their way and what would a good day look like? We’ll take it from there." next={{ href: "/solutions/ai-consulting-strategy", label: "Strategy" }} />
      </main>
    </PageTransition>
  );
}
