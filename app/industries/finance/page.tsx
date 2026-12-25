import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { LedgerMatch } from "@/components/signature/LedgerMatch";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/finance", "Finance AI solutions", "AI for finance teams and firms: reconciliation, document checks, month end and reporting, with an audit trail behind every figure.", "finance");

const trail = [
  { at: "Received", detail: "Statement saved exactly as it arrived, with a fingerprint that shows if it’s ever altered." },
  { at: "Read", detail: "Each figure linked to its place on the page." },
  { at: "Compared", detail: "The rule used, and the version of that rule, written down beside the result." },
  { at: "Questioned", detail: "What was unusual, who was asked and what they said." },
  { at: "Approved", detail: "A name, a time and nothing left to memory." },
];

export default function FinancePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="Finance AI solutions" title={["Every penny", "explained"]} intro="Fast is easy. Fast, correct and able to prove it is the job. That’s how we build for finance." form="coins" />
        <ImageBand name="finance" as="slats" />
        <section className="py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[15ch]">Four match. One needs a person.</SplitReveal>
            <div className="mt-14 lg:mt-20">
              <LedgerMatch />
            </div>
          </div>
        </section>
        <Struck
          look="ledger"
          ground="day"
          title="Month end, before and after"
          items={[
            { problem: "Three days of ticking lines", answer: "One hour of odd ones", body: "Everything that agrees is cleared with a reason. People see only what doesn’t." },
            { problem: "A receipt nobody can read", answer: "Read, and marked unsure", body: "Smudged figures are flagged with the image beside them. Nothing is guessed." },
            { problem: "“Where did this come from?”", answer: "One click to the source", body: "Every number in the report links back to the page it was taken from." },
          ]}
        />
        <section>
          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="blue gutter py-20 lg:py-0">
              <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-between lg:py-28">
                <SplitReveal className="display text-[clamp(2.3rem,4.6vw,5.8rem)]">Follow any figure home</SplitReveal>
                <p className="max-w-sm text-lg max-lg:mt-6 lg:text-xl">Choose a number in a report and trace it back, step by step, to the document it came from.</p>
              </div>
            </div>
            <ol className="bg-graphite">
              {trail.map((t, i) => (
                <li key={t.at} className="gutter flex flex-col justify-center border-b border-gunmetal py-12 last:border-0 lg:min-h-[44svh] lg:pl-[5vw]">
                  <h3 className="display flex items-baseline gap-5 text-[clamp(2.2rem,5vw,6rem)]">
                    <span aria-hidden="true" className="text-[0.5em] text-steel">
                      {i + 1}
                    </span>
                    {t.at}
                  </h3>
                  <p className="mt-4 max-w-lg text-lg text-silver lg:text-xl">{t.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <ImageBand name="finance2" as="slats" />
        <section className="py-28 lg:py-44">
          <div className="gutter">
            <SplitReveal className="display type-giant lg:!text-[5.6vw]">Rules for rules. Models for reading.</SplitReveal>
            <div className="mt-12 grid gap-12 text-lg text-silver lg:mt-20 lg:grid-cols-[1fr_1fr_0.7fr] lg:gap-[4vw] lg:text-xl">
              <p>Sums, limits and tax logic run as ordinary code, so the same input always gives the same answer. We never ask a language model to do arithmetic.</p>
              <p>The model does what it’s good at: reading a crumpled receipt, understanding an odd reference and writing the question to a supplier.</p>
              <p className="text-lg text-steel">Our systems support your team’s work. They don’t give investment advice or make lending decisions.</p>
            </div>
          </div>
        </section>
        <NextPage ground="day" title="Close the month calmly" body="Month end should be a quiet afternoon. Tell us which reconciliation takes longest. It’s usually the right place to begin." next={{ href: "/industries/education", label: "Education" }} />
      </main>
    </PageTransition>
  );
}
