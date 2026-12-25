import { ImageBand } from "@/components/page/ImageBand";
import { LitText } from "@/components/page/LitText";
import { NextPage } from "@/components/page/NextPage";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { HandoverSlider } from "@/components/signature/HandoverSlider";
import { Philosophy } from "@/components/signature/Philosophy";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/about", "About us", "aigenieus is a small team of strategists, designers and engineers building AI that takes on the busywork and leaves the thinking to people.", "about");

const refusals = ["Pretend to be human", "Decide who gets hired, housed or treated", "Hide a mistake", "Lock you in", "Use your data to train public models"];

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
        <section aria-label="What to keep and what to hand over">
          <HandoverSlider />
        </section>
        <ImageBand name="about3" as="window" />
        <section className="day py-24 lg:py-36">
          <div className="gutter">
            <h2 className="text-xl font-semibold">Things we won’t build a system to do</h2>
            <Reveal as="ul" className="mt-10 lg:mt-14">
              {refusals.map((r) => (
                <li key={r} className="display border-b border-current/20 py-5 text-[clamp(1.9rem,5vw,6.2rem)] lg:py-7">
                  {r}
                </li>
              ))}
            </Reveal>
          </div>
        </section>
        <NextPage ground="blue" title="Come and meet us" body="No pitch, no slides. Tell us what your week looks like and we’ll tell you what we’d try." action="Contact us" href="/contact" next={{ href: "/process", label: "Our process" }} />
      </main>
    </PageTransition>
  );
}
