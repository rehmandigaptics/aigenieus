import { MagneticLink } from "@/components/ui/MagneticLink";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { CONTACT_HREF } from "@/lib/content";

export function FinalCta() {
  return (
    <section id="contact" className="relative flex min-h-[max(115svh,760px)] flex-col overflow-hidden">
      <ParallaxImage
        src="/images/volt-cta-horizon.webp"
        alt="Four people on a dark shore watching a plume of blue smoke cross the evening sky"
        sizes="(min-width: 768px) 125vw, 240vw"
        className="!absolute inset-0"
      />
      <div className="absolute inset-x-0 top-0 h-2/3 bg-linear-to-b from-void to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/6 bg-linear-to-t from-void to-transparent" />
      <div className="gutter relative pt-24 lg:pt-28">
        <SplitReveal className="display type-giant max-w-[12ch] lg:!text-[8.6vw]">Keep the genius. Automate the rest.</SplitReveal>
        <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9">
          <MagneticLink href={CONTACT_HREF} tone="frost">
            Start a project
          </MagneticLink>
          <p className="max-w-xs">Tell us the one task your team would happily never do again.</p>
        </div>
      </div>
    </section>
  );
}
