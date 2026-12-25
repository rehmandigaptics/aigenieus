import { ImageBand } from "@/components/page/ImageBand";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { ParcelJourney } from "@/components/signature/ParcelJourney";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/ecommerce", "E-commerce AI solutions", "AI for online retail: product advice, catalogue content, stock, delivery updates and returns that connect with the shop you already run.", "ecommerce");

const catalogue = ["Titles", "Descriptions", "Size guides", "Translations", "Alt text", "Search terms", "Comparisons", "Care notes"];

export default function EcommercePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="E-commerce AI solutions" title={["From “maybe”", "to doorstep"]} intro="A sale is lost in small moments: an unanswered question, a late parcel, a painful return. We look after those." form="parcel" />
        <ImageBand name="ecommerce" as="window" />
        <section className="overflow-hidden py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl mx-auto max-w-[14ch] lg:text-center">Follow one order, there and back</SplitReveal>
            <div className="mt-24 lg:mt-36">
              <ParcelJourney />
            </div>
          </div>
        </section>
        <Struck
          ground="day"
          title="Where baskets get left behind"
          items={[
            { problem: "“Will it fit?”", answer: "Medium. Runs small.", body: "Answered from your size guide and what past buyers kept, before the tab is closed." },
            { problem: "Sold, but not in stock", answer: "Hidden before it hurts", body: "Low counts are noticed as items are picked, and the shop front follows." },
            { problem: "“Where’s my refund?”", answer: "Already on its way", body: "The customer hears at each step, so the question never needs asking." },
          ]}
        />
        <ImageBand name="ecommerce2" as="pan" />
        <section className="overflow-hidden py-24 lg:py-36">
          <div className="gutter grid gap-6 lg:grid-cols-2 lg:gap-[6vw]">
            <SplitReveal className="display type-lg max-w-[14ch]">A catalogue that writes itself, then waits for you</SplitReveal>
            <p className="max-w-lg text-lg text-silver lg:self-end lg:text-xl">Drafted from supplier data and your own photographs. Your team approves by the batch and corrects by exception.</p>
          </div>
          <Reveal as="ul" className="gutter mt-14 flex flex-wrap items-baseline gap-x-[2.4vw] gap-y-1 lg:mt-20">
            {catalogue.map((c, i) => (
              <li key={c} className={`display text-[clamp(2.3rem,5vw,6.3rem)] ${i % 3 === 1 ? "text-volt" : i % 3 === 2 ? "text-steel" : ""}`}>
                {c}
              </li>
            ))}
          </Reveal>
        </section>
        <section className="blue grid lg:grid-cols-2">
          <div className="gutter bg-[#050608] py-20 text-white lg:py-32">
            <p className="text-xl font-semibold">An ordinary Tuesday</p>
            <p className="display mt-10 text-[clamp(2.3rem,5vw,6.3rem)] lg:mt-40">Same speed</p>
            <p className="mt-6 max-w-md text-lg text-[#c6ccd5] lg:text-xl">Refunds above your limit wait for a person, whatever the season. So do messages from anyone who’s upset.</p>
          </div>
          <div className="gutter py-20 lg:py-32">
            <p className="text-xl font-semibold">Peak season</p>
            <p className="display mt-10 text-[clamp(2.3rem,5vw,6.3rem)] lg:mt-40">Same promise</p>
            <p className="mt-6 max-w-md text-lg lg:text-xl">When orders triple, questions do too. The assistant keeps answering at the same speed and passes only the hard ones on.</p>
          </div>
        </section>
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">We connect to the shop, warehouse and helpdesk you already use. Your customers won’t notice a thing, except that it works.</LitText>
        </section>
        <NextPage ground="blue" title="Fix the return trip" body="Tell us your most common return reason. It’s often the cheapest problem to solve." next={{ href: "/industries/finance", label: "Finance" }} />
      </main>
    </PageTransition>
  );
}
