import Link from "next/link";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { ProjectBrief } from "@/components/signature/ProjectBrief";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/get-started", "Get started", "Shape your first AI project in four short steps and send us the brief.", "start");

const tips = [
  { title: "Pick something small", body: "One task, not a department. You can always add the next one." },
  { title: "Bring an example", body: "A real email, form or report tells us more than any description." },
  { title: "Name the expert", body: "Someone on your team knows every odd exception. We’d love to meet them." },
];

export default function GetStartedPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Get started" title={["Shape your", "first project"]} intro="Four short steps, about the task and not the technology. You’ll have a clear brief at the end." form="arrow" />
        <ProjectBrief />
        <ImageBand name="start" />
        <section className="day gutter py-28 lg:py-44">
          <SplitReveal className="display type-xl max-w-[12ch] lg:!text-[5vw]">What makes a good first project</SplitReveal>
          <Reveal className="mt-14 grid gap-12 lg:mt-24 lg:grid-cols-[5fr_4fr_3fr] lg:gap-[3vw]">
            {tips.map((t, i) => (
              <div key={t.title} className={`border-t border-current/20 pt-6 ${["", "lg:mt-20", "lg:mt-40"][i]}`}>
                <h3 className="display type-lg">{t.title}</h3>
                <p className="mt-4 max-w-sm text-lg text-silver">{t.body}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-20 text-lg text-steel">
            Not ready yet?{" "}
            <Link href="/process" className="text-frost underline decoration-volt decoration-2 underline-offset-[6px] transition-colors hover:text-volt">
              See how a project runs
            </Link>
          </p>
        </section>
      </main>
    </PageTransition>
  );
}
