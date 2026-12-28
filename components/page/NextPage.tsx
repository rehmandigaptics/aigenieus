import Link from "next/link";
import { LateForm } from "@/components/three/LateForm";
import type { FormName } from "@/components/three/forms";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { SplitReveal } from "@/components/ui/SplitReveal";

type Props = { form: FormName; title: string; body: string; action?: string; href?: string; next: { href: string; label: string }; ground?: "" | "day" | "blue" };

/** Closing invitation, where the page’s own sculpture comes back, then the way onward. */
export function NextPage({ form, title, body, action = "Start a project", href = "/contact", next, ground = "" }: Props) {
  return (
    <section>
      <div className={`gutter ${ground === "day" ? "day" : ""} ${ground ? "py-16 lg:py-24" : "pb-16 pt-4 lg:pb-24"}`}>
        <div className="blue relative grid overflow-hidden rounded-2xl lg:min-h-[clamp(32rem,38vw,46rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <LateForm form={form} className="relative h-72 sm:h-96 lg:order-last lg:h-auto" />
          <div className="relative flex flex-col items-start justify-center p-6 pt-2 sm:p-10 sm:pt-4 lg:p-[clamp(2.5rem,5vw,6rem)] lg:pr-0">
            <SplitReveal className="display text-[clamp(2.5rem,5.4vw,6.6rem)]">{title}</SplitReveal>
            <p className="mt-6 max-w-[30rem] text-lg text-silver lg:mt-8 lg:text-xl">{body}</p>
            <MagneticLink href={href} tone="frost" className="mt-8 lg:mt-10">
              {action}
            </MagneticLink>
          </div>
        </div>
      </div>
      <Link href={next.href} className="group brushed gutter relative flex items-end justify-between gap-6 overflow-hidden py-9 text-void lg:py-14">
        <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-volt transition-transform duration-700 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none" />
        <span className="relative transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
          <span className="block font-medium">Next</span>
          <span className="display type-xl mt-2 block lg:!text-[5.4vw]">{next.label}</span>
        </span>
        <svg viewBox="0 0 60 40" className="relative w-14 shrink-0 transition-[translate,color] duration-700 ease-out-expo group-hover:translate-x-3 group-hover:text-white group-focus-visible:text-white motion-reduce:transform-none lg:w-28" aria-hidden="true">
          <path d="M2 20h54M38 3l18 17-18 17" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      </Link>
    </section>
  );
}
