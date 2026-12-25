import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { PageTransition } from "@/components/page/PageTransition";
import { Reveal } from "@/components/page/Reveal";
import { Shot } from "@/components/page/Shot";
import { ContactForm } from "@/components/signature/ContactForm";
import { CONTACT_EMAIL } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact us", "Write to aigenieus. Your message goes to someone who designs and builds the systems.", "contact");

const after = [
  { title: "Someone reads it", body: "A person who builds these systems, not a sales queue." },
  { title: "We ask a question or two", body: "By email, or on a call if that’s easier for you." },
  { title: "You get a straight answer", body: "Whether we can help, how we’d begin or who else to try." },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main">
        <PageHero name="Contact us" title={["Say", "hello"]} intro="A half-formed idea is a perfectly good reason to write." form="signal" />
        <div className="grid lg:grid-cols-2">
          <section className="blue relative overflow-hidden max-lg:min-h-[26rem] lg:sticky lg:top-0 lg:h-svh lg:min-h-[640px]">
            <div className="absolute inset-0">
              <Shot name="contact" sizes="(min-width: 1024px) 90vw, 180vw" />
            </div>
            {images.contact && <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/60" />}
            <div className="gutter relative flex h-full flex-col justify-between gap-14 py-16 text-white max-lg:min-h-[26rem] lg:pb-14 lg:pt-32">
              <h2 className="display text-[clamp(2.2rem,4.2vw,5rem)] max-w-[12ch]">Tell us what your week looks like</h2>
              <div>
                <p className="text-lg text-[#e2e6ec] lg:text-xl">Prefer your own email app?</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block text-xl font-semibold underline decoration-volt decoration-2 underline-offset-[6px] lg:text-2xl">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </section>
          <section className="day relative px-[clamp(1.25rem,5vw,7rem)] pb-24 pt-16 lg:py-32">
            <h2 className="display type-lg">Write to us</h2>
            <p className="mb-14 mt-5 max-w-lg text-lg text-silver lg:mb-20 lg:text-xl">
              Want to give us more detail?{" "}
              <Link href="/get-started" className="font-semibold text-frost underline decoration-volt decoration-2 underline-offset-[6px] transition-colors hover:text-volt">
                Use the short project brief
              </Link>{" "}
              and we’ll have what we need to reply properly.
            </p>
            <ContactForm />
          </section>
        </div>
        <section className="blue relative py-24 lg:py-36">
          <div className="gutter">
            <h2 className="text-xl font-semibold">Then what happens?</h2>
            <Reveal as="ol" className="mt-10 lg:mt-16">
              {after.map((a) => (
                <li key={a.title} className="grid gap-x-[4vw] gap-y-3 border-t border-current/20 py-8 lg:grid-cols-[1fr_22rem] lg:items-end lg:py-10">
                  <h3 className="display text-[clamp(2.3rem,4.6vw,5.8rem)]">{a.title}</h3>
                  <p className="text-lg lg:text-xl">{a.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
