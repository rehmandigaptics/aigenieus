import { Boundary } from "@/components/page/Boundary";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { ImageBand } from "@/components/page/ImageBand";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Cases } from "@/components/signature/Cases";
import { LessonLevels } from "@/components/signature/LessonLevels";
import { Struck } from "@/components/signature/Struck";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/industries/education", "Education AI solutions", "AI for schools, colleges and training teams: adapted materials, lighter admin and patient study help, with teachers in charge.", "education");

const hours = [
  { title: "Sunday evening", body: "Lesson materials adapted for the class you actually have, ready to edit." },
  { title: "Monday morning", body: "Absence messages read, recorded and passed to the right person." },
  { title: "Wednesday night", body: "A student stuck on question four gets a hint, not the answer." },
  { title: "End of term", body: "Report comments drafted from the teacher’s own notes, for the teacher to rewrite." },
];

export default function EducationPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero parent={{ href: "/industries", label: "Industries" }} name="Education AI solutions" title={["Let", "teachers", "teach"]} intro="Planning, adapting, chasing and reporting fill the week. We give some of that week back." form="book" />
        <ImageBand name="education" as="window" />
        <section className="day pb-24 pt-10 lg:pb-36 lg:pt-16">
          <div className="gutter">
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-[6vw]">
              <SplitReveal className="display type-xl max-w-[13ch]">One lesson, four ways in</SplitReveal>
              <p className="max-w-lg text-lg text-silver lg:self-end lg:text-xl">The teacher writes it once. Each version is a draft they can change, and the facts stay the same.</p>
            </div>
            <div className="mt-12 lg:mt-20">
              <LessonLevels />
            </div>
          </div>
        </section>
        <Cases look="follow" title="A lighter week" photo="education2" items={hours} />
        <Struck
          look="ledger"
          ground="blue"
          title="What fills a teacher’s evening"
          items={[
            { problem: "Rewriting for the third time", answer: "Edited, not rewritten", body: "One lesson, adapted for the readers in the room and ready for a teacher’s pen." },
            { problem: "Forty absence messages", answer: "One short list", body: "Read, recorded and passed on, with anything worrying sent to a person first." },
            { problem: "Finding out too late", answer: "Noticed on Wednesday", body: "When a student is stuck on the same step twice, their teacher hears about it." },
          ]}
        />
        <div className="day">
          <Boundary
            heading="Help with learning, not a way around it"
            does={{ title: "The assistant will", items: ["Explain something a third time", "Ask a question back", "Point to the page in the textbook", "Tell a teacher when someone is stuck"] }}
            stays={{ title: "The assistant won’t", items: ["Write the essay", "Give final grades", "Discuss one student with another", "Replace a conversation about wellbeing"] }}
          />
        </div>
        <section className="gutter py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">Young people’s data deserves extra care. We collect the least we can, keep it briefly and never use it to train public models.</LitText>
        </section>
        <NextPage ground="day" title="Win back an hour" body="Ask your staff which task they’d drop first. Then tell us, and we’ll see what can be done." next={{ href: "/industries/professional-services", label: "Professional services" }} />
      </main>
    </PageTransition>
  );
}
