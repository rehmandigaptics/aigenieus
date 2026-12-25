import Link from "next/link";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { SplitReveal } from "@/components/ui/SplitReveal";

type Props = { title: string; body: string; action?: string; href?: string; next: { href: string; label: string }; ground?: "" | "day" | "blue" };

/** Closing call to action, then the way onward. */
export function NextPage({ title, body, action = "Start a project", href = "/get-started", next, ground = "" }: Props) {
  return (
    <section>
      <div className={`${ground} gutter grid gap-10 pb-24 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-20 lg:pb-40 ${ground ? "pt-28 lg:pt-48" : "pt-10"}`}>
        <SplitReveal className="display type-giant lg:!text-[5.6vw]">{title}</SplitReveal>
        <div className="flex flex-col items-start gap-6 lg:pb-4">
          <p className="text-lg text-silver">{body}</p>
          <MagneticLink href={href}>{action}</MagneticLink>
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
