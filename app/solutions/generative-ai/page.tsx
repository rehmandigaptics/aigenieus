import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Cases } from "@/components/signature/Cases";
import { OneBrief } from "@/components/signature/OneBrief";
import { VoiceCheck } from "@/components/signature/VoiceCheck";
import { WordNetwork } from "@/components/signature/WordNetwork";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/solutions/generative-ai", "Generative AI solutions", "Writing, image and document tools that work from your facts, in your voice, with checks before anything is published.", "generative");

const makes = [
  { title: "Proposals and reports", body: "Assembled from past work, current prices and the notes from this morning’s call." },
  { title: "Product content", body: "Descriptions, translations and image variations for a whole catalogue, from one set of facts." },
  { title: "Summaries", body: "Long meetings, threads and documents reduced to what was decided and who’s doing it." },
  { title: "Images and layouts", body: "On-brand visuals made from your own product photography, with the rights questions settled first." },
];

export default function GenerativePage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/solutions", label: "Solutions" }} name="Generative AI solutions" title={["Never", "start from", "blank"]} intro="Anyone can get a model to write. We build tools that write from your facts, in your voice, and know what they’re not allowed to claim." form="bloom" />
        <ImageBand name="generative" as="slats" />
        <section className="gutter py-24 lg:py-36">
          <SplitReveal className="mb-10 text-xl font-semibold lg:mb-14">Every phrase has a source</SplitReveal>
          <WordNetwork />
        </section>
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-giant lg:!text-[5.6vw]">Say it once. Use it everywhere.</SplitReveal>
            <div className="mt-14 lg:mt-24">
              <OneBrief />
            </div>
          </div>
        </section>
        <Cases look="over" title="What teams ask us to make" photo="generative2" items={makes} />
        <section className="py-28 lg:py-44">
          <div className="gutter">
            <div className="mb-14 grid gap-5 lg:mb-20 lg:grid-cols-2 lg:gap-[6vw]">
              <SplitReveal className="text-xl font-semibold">Then it checks its own homework</SplitReveal>
              <p className="max-w-lg text-lg text-silver lg:text-xl">Each draft is compared with your style guide and your product records before a person sees it. Here’s one that failed.</p>
            </div>
            <VoiceCheck />
          </div>
        </section>
        <NextPage form="bloom" title="Keep your voice" body="Send us three things you’ve written and liked. That’s how the tool learns what good sounds like." next={{ href: "/solutions/chatbots-virtual-assistants", label: "Assistants" }} />
      </main>
    </PageTransition>
  );
}
