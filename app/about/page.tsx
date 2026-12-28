import { ImageBand } from "@/components/page/ImageBand";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { LinesWeHold } from "@/components/signature/LinesWeHold";
import { PeopleAndMachines } from "@/components/signature/PeopleAndMachines";
import { Philosophy } from "@/components/signature/Philosophy";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/about", "About us", "aigenieus is a small team of strategists, designers and engineers building AI that takes on the busywork and leaves the thinking to people.", "about");

export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="About us" title={["Human first,", "then machine"]} intro="We’re strategists, designers and engineers who like tidy systems and long lunches. We think good software should give people more of both." form="link" />
        <ImageBand name="about" />
        <section className="gutter relative bg-void py-28 lg:py-44">
          <LitText className="type-lg max-w-[24ch]">Clever people spend too much of their day on work that isn’t clever. We started aigenieus to give them that time back.</LitText>
        </section>
        <ImageBand name="about2" as="plate" line="Curious, by trade" />
        <Philosophy />
        <PeopleAndMachines />
        <ImageBand name="about3" as="window" />
        <LinesWeHold />
        <NextPage form="link" ground="blue" title="Come and meet us" body="No pitch, no slides. Tell us what your week looks like and we’ll tell you what we’d try." action="Contact us" href="/contact" next={{ href: "/process", label: "Our process" }} />
      </main>
    </PageTransition>
  );
}
