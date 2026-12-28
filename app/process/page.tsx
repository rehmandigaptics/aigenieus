import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { HowWeTalk } from "@/components/signature/HowWeTalk";
import { Journey } from "@/components/signature/Journey";
import { WorkingEarly } from "@/components/signature/WorkingEarly";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/process", "Our process", "How an aigenieus project runs, from the first conversation to a live system: what we do, what we need from you and when either side can stop.", "process");

export default function ProcessPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Our process" title={["Small steps,", "open doors"]} intro="Five phases. Each one ends with something you can use and a real chance to stop." form="loop" />
        <ImageBand name="process" as="slats" />
        <Journey />
        <WorkingEarly />
        <HowWeTalk />
        <NextPage form="loop" ground="blue" title="Start with an hour" body="The first phase begins with a conversation. Bring the task and someone who knows it." next={{ href: "/faqs", label: "FAQs" }} />
      </main>
    </PageTransition>
  );
}
