import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { AgentAnatomy } from "@/components/signature/AgentAnatomy";
import { AutonomyDial } from "@/components/signature/AutonomyDial";
import { Cases } from "@/components/signature/Cases";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/ai-agent-development", "AI agent development", "Custom AI agents that use your tools, follow your limits and keep a record of every step they take.", "agents");

const cases = [
  { title: "The returns desk", body: "Finds the order, checks the policy and settles the simple ones. Anything over your limit waits for a person." },
  { title: "Chasing suppliers", body: "Notices a late delivery, writes to the supplier and updates the order when the answer comes back." },
  { title: "Research", body: "Reads the sources you trust, compares what they say and shows where each line came from." },
];
const tests = [
  { title: "Replay the past", body: "We run the agent on real cases your team has already solved, then compare the answers side by side." },
  { title: "Try to break it", body: "We feed it missing details, angry customers and instructions hidden inside documents, and fix what gives way." },
  { title: "Work in the shadows", body: "It handles live cases without sending anything, while your team marks its work." },
  { title: "Open the door slowly", body: "It takes one type of case, then the next. Each step up is your decision, made on evidence." },
];

export default function AgentsPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="AI agent development" title={["Software", "that sees", "it through"]} intro="A chatbot tells you how to do the job. An agent does the job, asks when it’s unsure and shows you what it did." form="orbit" />
        <ImageBand name="agents" as="window" />
        <AgentAnatomy />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[13ch]">You decide how far it goes</SplitReveal>
            <div className="mt-14 lg:mt-24">
              <AutonomyDial />
            </div>
          </div>
        </section>
        <Cases title="Where an agent earns its place" photo="agents2" items={cases} />
        <section className="blue py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-giant lg:!text-[5.6vw]">Trust, earned in order</SplitReveal>
            <p className="mt-6 max-w-lg text-lg lg:text-xl">An agent that works in a demo is easy. One you’d leave alone with a customer takes four steps.</p>
            <Reveal as="ol" className="mt-16 grid gap-x-[5vw] lg:mt-24 lg:grid-cols-2">
              {tests.map((t, i) => (
                <li key={t.title} className={`grid grid-cols-[auto_1fr] items-start gap-6 border-t border-current/20 py-8 lg:gap-10 lg:py-10 ${i % 2 ? "lg:mt-28" : ""}`}>
                  <span aria-hidden="true" className="display text-[clamp(2.3rem,5.6vw,7.0rem)] !leading-[0.75]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="display type-md">{t.title}</h3>
                    <p className="mt-3 text-lg">{t.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
        <NextPage form="orbit" ground="day" title="Give it one job" body="The best first agent has a narrow job and an owner who knows it well. Who’s that on your team?" next={{ href: "/solutions/business-process-automation", label: "Automation" }} />
      </main>
    </PageTransition>
  );
}
