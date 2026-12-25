import { ImageBand } from "@/components/page/ImageBand";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { FloorPlan } from "@/components/signature/FloorPlan";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/real-estate", "Real estate AI solutions", "AI for agencies, landlords and developers: instant replies to enquiries, smarter viewings, better listings and calmer maintenance.", "realEstate");

const people = [
  { who: "For agencies", what: "Reply first, and well.", body: "Buyers write to several agents at once. A prompt, specific answer earns the viewing, and your team takes over from there." },
  { who: "For landlords", what: "Fewer surprises.", body: "Certificates, renewals and repairs are tracked in one place, and you hear about a problem while it’s still small." },
  { who: "For developers", what: "One version of the truth.", body: "Plans, prices and availability stay in step across brochures, listings and the sales suite." },
];

export default function RealEstatePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="Real estate AI solutions" title={["Be there", "for the", "viewing"]} intro="Property is a people business buried in messages. We handle the messages, so your agents can be in the room." form="tower" />
        <ImageBand name="realEstate" as="slats" />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[13ch]">Walk through an agency’s day</SplitReveal>
            <div className="mt-14 lg:mt-20">
              <FloorPlan />
            </div>
          </div>
        </section>
        <Struck
          look="ledger"
          title="Three ways a sale slips away"
          items={[
            { problem: "The enquiry that waited until Monday", answer: "Answered on Sunday night", body: "With facts from the listing, and the buyer’s must-haves noted for the agent." },
            { problem: "Two buyers, one viewing slot", answer: "A diary that knows", body: "Times are offered from the real calendar, keys and travel included." },
            { problem: "The certificate that ran out", answer: "Renewed a month early", body: "Dates are watched and the right person is reminded while there’s still time." },
          ]}
        />
        <ImageBand name="realEstate2" as="pan" />
        <section>
          {people.map((p, i) => (
            <div key={p.who} className={`lg:sticky lg:top-0 motion-reduce:lg:static ${["bg-graphite", "brushed text-[#050608]", "blue"][i]}`}>
              <div className={`gutter flex min-h-[70svh] flex-col justify-between gap-16 py-16 lg:min-h-svh lg:py-24 ${i === 1 ? "lg:items-end lg:text-right" : ""}`}>
                <p className="text-xl font-semibold">{p.who}</p>
                <div>
                  <h2 className="display max-w-[11ch] text-[clamp(2.3rem,5.6vw,7.0rem)]">{p.what}</h2>
                  <p className={`mt-8 max-w-xl text-lg lg:text-2xl lg:leading-snug ${i === 1 ? "lg:ml-auto" : ""}`}>{p.body}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
        <section className="relative bg-void py-28 lg:py-44">
          <div className="gutter">
            <LitText className="type-lg max-w-[24ch]">Software can find a buyer three bedrooms and a garden. Your agent knows they’ll choose the one with the light.</LitText>
            <div className="mt-24 grid gap-8 border-t border-gunmetal pt-10 text-lg text-silver lg:mt-36 lg:grid-cols-[1fr_1.4fr_1.4fr] lg:gap-[4vw]">
              <h2 className="display type-md text-frost">Fair by design</h2>
              <p>Housing decisions change lives, so our systems don’t score or rank the people who apply. They collect what’s needed and pass it to a person.</p>
              <p>Listings are checked for wording that could exclude someone, and descriptions stick to what the survey supports.</p>
            </div>
          </div>
        </section>
        <NextPage title="Open the door" body="Forward us a typical week of enquiries. We’ll show you how each one could have been answered." next={{ href: "/industries/ecommerce", label: "E-commerce" }} />
      </main>
    </PageTransition>
  );
}
