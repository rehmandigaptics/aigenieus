import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { Product } from "@/components/sections/Product";
import { CloseUps } from "@/components/signature/CloseUps";
import { ConsoleStage } from "@/components/signature/ConsoleStage";
import { LimitsPanel } from "@/components/signature/LimitsPanel";
import { RunLayers } from "@/components/signature/RunLayers";
import { RunReplay } from "@/components/signature/RunReplay";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/product", "AI product showcase", "The aigenieus console: watch your agents work, approve what matters, set their limits and replay any decision.", "product");

const roles = [
  { who: "The manager", sees: "What got done, what’s waiting and where the queue is growing." },
  { who: "The expert", sees: "The cases that need judgement, with the facts already gathered." },
  { who: "The auditor", sees: "Every action, source and approval, in order and ready to export." },
  { who: "The engineer", sees: "Errors, versions, running costs and the switch that stops everything." },
];

export default function ProductPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="AI product showcase" title={["One screen,", "full control"]} intro="Agents work out of sight. This is where you see them, steer them and stop them. Scroll, press and drag your way through it." form="screen" />
        <ConsoleStage />
        <div className="pt-24 lg:pt-36">
          <Product />
        </div>
        <RunLayers />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <div className="mb-12 grid gap-5 lg:mb-20 lg:grid-cols-[1fr_24rem] lg:gap-[6vw]">
              <SplitReveal className="display type-giant lg:!text-[5.6vw]">Rewind any decision</SplitReveal>
              <p className="text-lg text-silver lg:self-end lg:text-xl">When someone asks “why did it do that?”, drag the slider and read the answer.</p>
            </div>
            <RunReplay />
          </div>
        </section>
        <CloseUps />
        <section className="py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[12ch]">Set the limits yourself</SplitReveal>
            <div className="mt-14 lg:mt-24">
              <LimitsPanel />
            </div>
          </div>
        </section>
        <ImageBand name="product" as="window" />
        <section className="blue py-24 lg:py-36">
          <div className="gutter">
            <h2 className="text-xl font-semibold">Everyone sees what they need</h2>
            <Reveal as="dl" className="mt-10 lg:mt-16">
              {roles.map((r, i) => (
                <div key={r.who} className="grid gap-x-[4vw] gap-y-3 py-6 max-lg:!pl-0 lg:grid-cols-[auto_22rem] lg:items-end lg:justify-start lg:py-7" style={{ paddingLeft: `${i * 7}vw` }}>
                  <dt className="display text-[clamp(2.3rem,5vw,6.3rem)]">{r.who}</dt>
                  <dd className="text-lg leading-snug lg:pb-2 lg:text-xl">{r.sees}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
        <NextPage form="screen" ground="day" title="See it with your work" body="We’ll set up a walkthrough using a task from your business instead of our sample one." action="Ask for a walkthrough" href="/contact" next={{ href: "/process", label: "Our process" }} />
      </main>
    </PageTransition>
  );
}
