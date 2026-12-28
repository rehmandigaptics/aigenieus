import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { CatalogueDraft } from "@/components/signature/CatalogueDraft";
import { ParcelJourney } from "@/components/signature/ParcelJourney";
import { PeakSeason } from "@/components/signature/PeakSeason";
import { ShopConnections } from "@/components/signature/ShopConnections";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/ecommerce", "E-commerce AI solutions", "AI for online retail: product advice, catalogue content, stock, delivery updates and returns that connect with the shop you already run.", "ecommerce");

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
        <CatalogueDraft />
        <PeakSeason />
        <ShopConnections />
        <NextPage form="parcel" ground="blue" title="Fix the return trip" body="Tell us your most common return reason. It’s often the cheapest problem to solve." next={{ href: "/industries/finance", label: "Finance" }} />
      </main>
    </PageTransition>
  );
}
