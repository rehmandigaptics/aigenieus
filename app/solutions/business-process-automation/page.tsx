import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { BeforeAfter } from "@/components/signature/BeforeAfter";
import { Flow } from "@/components/signature/Flow";
import { JobScorer } from "@/components/signature/JobScorer";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/business-process-automation", "Business process automation", "Automation for orders, invoices, onboarding and reporting that connects the tools you already use and stops for a person when it should.", "automation");

const departments = [
  { team: "Finance", jobs: "Invoices matched to orders. Reminders sent on the right day. Month-end checks run overnight." },
  { team: "Operations", jobs: "Orders entered from email. Delivery changes passed on. Stock gaps raised before they hurt." },
  { team: "People", jobs: "Accounts made for new starters. Documents collected. Leave requests routed to the right manager." },
  { team: "Sales", jobs: "Enquiries sorted and assigned. Quotes prepared from a call note. The CRM kept honest." },
  { team: "Service", jobs: "Tickets labelled and prioritised. Common requests completed. Complaints sent straight to a person." },
];

export default function AutomationPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="Business process automation" title={["Nobody", "misses copy", "and paste"]} intro="We join up the systems you already have, so information moves by itself and people step in only where judgement counts." form="belt" />
        <ImageBand name="automation" as="pan" />
        <Flow
          title="One invoice, no retyping"
          nodes={[
            { x: 7, y: 50, label: "Inbox", note: "An invoice arrives as a PDF, a photo or a line in an email. All three are fine." },
            { x: 27, y: 50, label: "Read", note: "The supplier, the lines and the total are picked out. Anything smudged is marked, not guessed." },
            { x: 49, y: 18, label: "Match to order", note: "Each line is compared with what was ordered and what was delivered." },
            { x: 49, y: 82, label: "Check the rules", note: "Your limits, your tax codes and your payment terms, applied the same way every time." },
            { x: 72, y: 82, label: "Ask a person", note: "Only when something doesn’t add up, with one clear question and the page it came from." },
            { x: 92, y: 50, label: "Accounts", note: "Filed, scheduled and logged. The original is one click away." },
          ]}
          links={[[0, 1], [1, 2], [1, 3], [2, 5], [3, 4], [4, 5]]}
        />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-xl max-w-[14ch]">The slow part is the space between steps</SplitReveal>
            <div className="mt-14 lg:mt-20">
              <BeforeAfter />
            </div>
          </div>
        </section>
        <section className="py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="text-xl font-semibold">Where it tends to hide</SplitReveal>
          </div>
          <Reveal as="dl" className="mt-10 lg:mt-14">
            {departments.map((d) => (
              <div key={d.team} className="group relative overflow-hidden border-t border-gunmetal last:border-b">
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-volt transition-transform duration-700 ease-out-expo group-hover:scale-x-100 motion-reduce:transition-none" />
                <div className="gutter relative grid items-center gap-x-[4vw] gap-y-3 py-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-5">
                  <dt className="display text-[clamp(2.3rem,5.6vw,7.0rem)]">{d.team}</dt>
                  <dd className="max-w-lg text-lg text-silver transition-colors duration-500 group-hover:text-white lg:text-xl">{d.jobs}</dd>
                </div>
              </div>
            ))}
          </Reveal>
        </section>
        <JobScorer />
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">When something doesn’t fit the pattern, the workflow stops, keeps its place and asks one clear question.</LitText>
          <p className="mt-10 max-w-lg text-lg text-silver lg:ml-auto lg:text-xl">Every run is logged with its inputs and its outcome. If a system goes down, jobs wait in line and resume, so nothing is quietly lost.</p>
        </section>
        <NextPage form="belt" ground="blue" title="Retire the spreadsheet" body="Send us the process everyone complains about. A rough sketch or a list of steps is plenty." next={{ href: "/solutions/generative-ai", label: "Generative AI" }} />
      </main>
    </PageTransition>
  );
}
