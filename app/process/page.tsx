import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { Journey } from "@/components/signature/Journey";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/process", "Our process", "How an aigenieus project runs, from the first conversation to a live system: what we do, what we need from you and when either side can stop.", "process");

const talk = [
  ["One shared channel", "Questions get answered where everyone can see them."],
  ["A short written update", "What we did, what we learned and what we need from you."],
  ["A live version, always", "You can open the current build whenever you like, rough edges included."],
  ["Costs in the open", "Estimates before work begins, and a warning well before anything changes."],
];

export default function ProcessPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Our process" title={["Small steps,", "open doors"]} intro="Five phases. Each one ends with something you can use and a real chance to stop." form="loop" />
        <ImageBand name="process" as="slats" />
        <Journey />
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">You’ll see something working early, and something new regularly. If you ever have to ask how it’s going, we’ve slipped.</LitText>
        </section>
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <h2 className="text-xl font-semibold">How we talk while we work</h2>
            <Reveal as="dl" className="mt-8 lg:mt-12">
              {talk.map(([dt, dd]) => (
                <div key={dt} className="grid gap-x-[4vw] gap-y-2 border-t border-current/20 py-7 lg:grid-cols-[1fr_24rem] lg:items-end lg:py-9">
                  <dt className="display type-xl">{dt}</dt>
                  <dd className="text-lg text-silver lg:text-xl">{dd}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
        <NextPage ground="blue" title="Start with an hour" body="The first phase begins with a conversation. Bring the task and someone who knows it." next={{ href: "/faqs", label: "FAQs" }} />
      </main>
    </PageTransition>
  );
}
