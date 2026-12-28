import Link from "next/link";
import { ImageBand } from "@/components/page/ImageBand";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { IndustryCards } from "@/components/signature/IndustryCards";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries", "Industries", "AI for healthcare, real estate, e-commerce, finance, education and professional services, shaped by how each one really works.", "industries");

const patterns = [
  { problem: "Too much arrives at once", where: "A clinic’s inbox on Monday. A shop’s in December.", href: "/solutions/business-process-automation", fix: "Sort it, then route it" },
  { problem: "The answer is in there somewhere", where: "Case files, policies, ten years of proposals.", href: "/solutions/generative-ai", fix: "Make it searchable" },
  { problem: "Someone has to check every line", where: "Statements, tenancies, contracts.", href: "/solutions/ai-agent-development", fix: "Check it all, show the odd one" },
  { problem: "People ask when you’re closed", where: "Buyers, patients, students and shoppers.", href: "/solutions/chatbots-virtual-assistants", fix: "Answer at midnight" },
];

export default function IndustriesPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Industries" title={["Every trade", "has its", "own mess"]} intro="We learn yours before we suggest anything. The rules, the odd exceptions and the jargon all matter." form="city" />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-[6vw]">
              <SplitReveal className="display max-w-[14ch] text-[clamp(2.3rem,4.6vw,5.4rem)]">Which one looks like your week?</SplitReveal>
              <p className="max-w-md text-lg text-silver lg:justify-self-end lg:self-end lg:text-xl">Six trades, each with one everyday job already handled. The scenes are examples.</p>
            </div>
            <div className="mt-12 lg:mt-20">
              <IndustryCards />
            </div>
          </div>
        </section>
        <section className="py-24 lg:py-36">
          <div className="gutter">
            <SplitReveal className="display type-giant lg:!text-[5.6vw]">Different worlds, familiar problems</SplitReveal>
          </div>
          <Reveal as="ul" className="mt-16 lg:mt-28">
            {patterns.map((p) => (
              <li key={p.problem} className="border-t border-gunmetal last:border-b">
                <Link href={p.href} className="group relative block overflow-hidden">
                  <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-volt transition-transform duration-700 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none" />
                  <span className="gutter relative grid gap-x-[4vw] gap-y-3 py-8 lg:grid-cols-[1fr_22rem] lg:items-end lg:py-12">
                    <span className="display text-[clamp(2.1rem,4.6vw,5.8rem)]">{p.problem}</span>
                    <span className="text-lg">
                      <span className="block text-silver transition-colors duration-500 group-hover:text-white">{p.where}</span>
                      <span className="mt-2 block font-semibold underline decoration-2 underline-offset-[6px]">{p.fix}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </section>
        <ImageBand name="industries" as="pan" />
        <section className="brushed gutter py-28 text-void lg:py-44">
          <SplitReveal className="display type-lg max-w-[24ch]">Not on the list? Good. The most interesting projects usually start with “ours is a bit unusual”.</SplitReveal>
        </section>
        <NextPage form="city" ground="blue" title="Teach us your trade" body="Spend half an hour telling us how your day really goes. We’ll come back with ideas that fit it." next={{ href: "/industries/healthcare", label: "Healthcare" }} />
      </main>
    </PageTransition>
  );
}
