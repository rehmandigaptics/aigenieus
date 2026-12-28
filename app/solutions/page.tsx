import { ImageBand } from "@/components/page/ImageBand";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { SolutionFinder } from "@/components/signature/SolutionFinder";
import { SolutionShowcase } from "@/components/signature/SolutionShowcase";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions", "AI solutions", "AI agents, automation, generative AI, assistants, custom software and strategy, designed around the work your team actually does.", "solutions");

const shared = [
  { title: "Your data stays yours", body: "We agree where it lives, who can see it and what the model may keep before anything moves." },
  { title: "People stay in charge", body: "Every system has a named owner on your side, a limit on what it can do and an off switch." },
  { title: "Results get checked", body: "We test against real examples from your work, before launch and after it." },
];

export default function SolutionsPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="AI solutions" title={["Six ways", "to lighten", "the load"]} intro="Some work needs an agent. Some needs a simple automation, and some just needs a better form. We’ll tell you which." form="cube" />
        <SolutionShowcase />
        <ImageBand name="solutions" as="slats" />
        <section className="gutter py-24 lg:py-36">
          <div className="mb-12 grid gap-5 lg:mb-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-[5vw]">
            <SplitReveal className="display max-w-[16ch] text-[clamp(2.2rem,4.4vw,5.2rem)]">Which of these sounds familiar?</SplitReveal>
            <p className="text-lg text-silver">Pick the one you’ve said out loud. We’ll tell you where we’d begin.</p>
          </div>
          <SolutionFinder />
        </section>
        <section className="gutter pb-28 pt-10 lg:pb-44">
          <LitText className="type-xl max-w-[20ch]">Whatever we build, three things don’t change.</LitText>
          <Reveal className="mt-16 lg:mt-24">
            {shared.map((s, i) => (
              <div key={s.title} className="grid gap-3 border-t border-gunmetal py-8 lg:grid-cols-12 lg:py-12">
                <h3 className={`display type-lg lg:col-span-6 ${["lg:col-start-1", "lg:col-start-2", "lg:col-start-3"][i]}`}>{s.title}</h3>
                <p className={`max-w-md text-lg text-silver lg:col-span-4 ${["lg:col-start-7", "lg:col-start-8", "lg:col-start-9"][i]}`}>{s.body}</p>
              </div>
            ))}
          </Reveal>
        </section>
        <NextPage form="cube" title="Bring us the messy one" body="Describe the task in your own words. We’ll tell you which approach fits, even if it’s none of these." next={{ href: "/solutions/ai-agent-development", label: "AI agents" }} />
      </main>
    </PageTransition>
  );
}
