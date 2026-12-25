import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { ContractReader } from "@/components/signature/ContractReader";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/professional-services", "Professional services AI solutions", "AI for law, accounting, consulting and architecture firms: document review, reusable knowledge and time capture, with confidentiality built in.", "professional");

const firms = [
  { name: "Law", body: "First-pass contract review against your own playbook. Research with a link to every authority, ready to be checked." },
  { name: "Accounting", body: "Client records collected, chased and sorted. Working papers assembled for the person who signs." },
  { name: "Consulting", body: "Every past deck and interview searchable, so a proposal starts from what the firm already knows." },
  { name: "Architecture", body: "Specifications compared with drawings. Planning conditions pulled out and tracked to the end." },
];

export default function ProfessionalServicesPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="Professional services AI solutions" title={["Sell", "judgement,", "not typing"]} intro="Clients pay for what you know. We build tools that find it, prepare it and get it in front of the right person." form="columns" />
        <ImageBand name="professional" as="pan" />
        <section className="overflow-hidden py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[13ch]">Read page six with us</SplitReveal>
            <div className="mt-14 lg:mt-24">
              <ContractReader />
            </div>
          </div>
        </section>
        <section className="day">
          {firms.map((f, i) => (
            <Reveal key={f.name}>
              <div className={`gutter grid items-end gap-x-[4vw] gap-y-4 border-b border-current/20 py-9 lg:py-10 ${i % 2 ? "lg:grid-cols-[24rem_1fr] lg:[&>h2]:order-2 lg:[&>h2]:text-right" : "lg:grid-cols-[1fr_24rem]"}`}>
                <h2 className="display text-[clamp(2.3rem,5.6vw,7.0rem)]">{f.name}</h2>
                <p className="text-lg text-silver lg:pb-4 lg:text-xl">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </section>
        <ImageBand name="professional2" as="plate" line="Known, and findable" />
        <Struck
          title="Hours nobody wants to bill"
          items={[
            { problem: "“We’ve done this before”", answer: "Here’s the 2019 version", body: "Past work found by what it says, not what someone called the file." },
            { problem: "Page forty, clause nine", answer: "Flagged before you open it", body: "Differences from your playbook are marked, with the wording you’d normally use beside them." },
            { problem: "Friday’s timesheet", answer: "Filled in by Thursday", body: "Drafted from the diary and the documents you worked on. You approve each line." },
          ]}
        />
        <section className="brushed py-24 text-void lg:py-36">
          <div className="gutter">
            <SplitReveal className="display text-[clamp(2.3rem,5.6vw,7.0rem)]">Walls that hold</SplitReveal>
            <div className="mt-12 grid gap-8 text-lg lg:ml-auto lg:mt-20 lg:w-[62vw] lg:grid-cols-2 lg:gap-[4vw] lg:text-xl">
              <p>The system respects the same permissions your people have. If someone can’t open a client’s file, it won’t quote from it either.</p>
              <p>It can run in your own cloud, and client material isn’t used to train public models. Privileged work stays privileged.</p>
            </div>
          </div>
        </section>
        <NextPage title="Put your past work to work" body="It’s a very fast junior who never minds being checked. The signature is still yours. Which document has your firm written a hundred times?" ground="blue" next={{ href: "/product", label: "Product" }} />
      </main>
    </PageTransition>
  );
}
