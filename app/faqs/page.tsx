import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { FaqBrowser } from "@/components/signature/FaqBrowser";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/faqs", "FAQs", "Straight answers about working with aigenieus: where to start, how data is protected, which models we use and what it costs to run.", "faqs");

export default function FaqsPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Frequently asked questions" title={["Ask us", "anything"]} intro="These are the questions we’d ask, if we were you. The short answers come first." form="question" />
        <section aria-label="Questions and answers" className="day gutter py-20 lg:py-32">
          <FaqBrowser />
        </section>
        <ImageBand name="faqs" />
        <NextPage form="question" ground="blue" title="Still wondering?" body="Send the question that isn’t here. A person who builds these systems will reply." action="Ask us" href="/contact" next={{ href: "/solutions", label: "Solutions" }} />
      </main>
    </PageTransition>
  );
}
