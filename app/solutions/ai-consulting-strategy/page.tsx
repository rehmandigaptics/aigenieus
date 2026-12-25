import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { OpportunityMap } from "@/components/signature/OpportunityMap";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/ai-consulting-strategy", "AI consulting and strategy", "A clear, honest view of where AI is worth your money, what to do first and what to leave alone.", "consulting");

const stages = [
  { title: "Watch", body: "We sit beside the people doing the work. The real process is rarely the one in the diagram.", get: "A plain map of how work moves today" },
  { title: "Weigh", body: "We list every idea, including the ones we doubt, and judge each by its value, its effort and what could go wrong.", get: "A ranked shortlist with reasons" },
  { title: "Test", body: "We try the riskiest assumption on a small sample of your data. A week of evidence beats a year of opinion.", get: "A working test and its results" },
  { title: "Plan", body: "We set out what to build, buy and skip, who owns it and what it’s likely to cost to run.", get: "A plan your board can read in one sitting" },
];
const questions = ["Is our data good enough?", "Should we build it or buy it?", "Which rules apply to us?", "Who looks after it once it’s live?", "How will we know it worked?"];

export default function ConsultingPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="AI consulting and strategy" title={["Start with", "a better", "question"]} intro="“What can we do with AI?” leads to demos. “What’s costing us the most time?” leads somewhere useful." form="spiral" />
        <ImageBand name="consulting" as="slats" />
        <section className="day py-24 lg:py-36">
          <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-[4vw]">
            <h2 className="text-xl font-semibold">Questions we’ll answer together</h2>
            <Reveal as="ul">
              {questions.map((q) => (
                <li key={q} className="display border-b border-current/20 py-5 text-[clamp(2rem,4.6vw,5.8rem)] first:pt-0 lg:py-7">
                  {q}
                </li>
              ))}
            </Reveal>
          </div>
        </section>
        <section className="gutter py-24 lg:py-36">
          <SplitReveal className="display type-xl max-w-[15ch]">Every idea gets a place on the map</SplitReveal>
          <div className="mt-14 lg:mt-20">
            <OpportunityMap />
          </div>
        </section>
        <section className="brushed py-24 text-void lg:py-36">
          <div className="gutter">
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-[6vw]">
              <SplitReveal className="display type-xl max-w-[13ch]">Four stages, each worth having</SplitReveal>
              <p className="max-w-lg text-lg lg:self-end lg:text-xl">You can stop after any of them and keep what you’ve got.</p>
            </div>
            <ol className="mt-16 lg:mt-24">
              {stages.map((s, i) => (
                <li key={s.title} className="grid gap-x-[3vw] gap-y-4 border-t border-current/20 py-8 lg:grid-cols-[8vw_minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] lg:py-10">
                  <span aria-hidden="true" className="display text-[clamp(2.3rem,4.6vw,5.8rem)] !leading-[0.8]">
                    {i + 1}
                  </span>
                  <h3 className="display text-[clamp(2.3rem,4.6vw,5.8rem)] !leading-[0.8]">{s.title}</h3>
                  <p className="text-lg lg:text-xl">{s.body}</p>
                  <p className="text-lg font-bold lg:text-xl">{s.get}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">We also build. So our advice has to survive contact with our own engineers.</LitText>
        </section>
        <NextPage title="Get a straight answer" body="Bring your list, or no list at all. The first conversation is about your work, not our services." next={{ href: "/industries", label: "Industries" }} />
      </main>
    </PageTransition>
  );
}
