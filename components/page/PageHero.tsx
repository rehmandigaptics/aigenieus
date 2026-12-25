"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { FormName } from "@/components/three/forms";

const PlateForm = dynamic(() => import("@/components/three/PlateForm"), { ssr: false });
const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

type Props = {
  /** One entry per line; each rises from behind its own mask. Keep lines short so the sculpture stays clear. */
  title: string[];
  /** Names the page plainly beneath the headline. */
  name: string;
  intro: string;
  form: FormName;
  parent?: { href: string; label: string };
  children?: React.ReactNode;
};

/** The banner every inner page shares: headline along the bottom, the page's own sculpture to the right. */
export function PageHero({ title, name, intro, form, parent, children }: Props) {
  return (
    <section className="relative flex min-h-[max(94svh,640px)] flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        <PlateForm forms={[form]} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[66%] bg-linear-to-t from-void from-45% to-transparent lg:hidden" />
      <div className="gutter pointer-events-none relative pb-12 pt-32 lg:pb-16">
        <h1>
          <span className="display type-giant block lg:!text-[clamp(4rem,8vw,9.5rem)]">
            {title.map((line, i) => (
              <span key={line} className="rise" style={delay(0.15 + i * 0.12)}>
                <span>{line} </span>
              </span>
            ))}
          </span>
        </h1>
        <div className="fade-in mt-8 grid gap-x-[5vw] gap-y-5 lg:mt-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,34rem)]" style={delay(0.7)}>
          <p className="pointer-events-auto text-lg font-semibold">
            {parent && (
              <>
                <Link href={parent.href} className="text-steel transition-colors hover:text-frost">
                  {parent.label}
                </Link>
                <span aria-hidden="true" className="mx-2 opacity-60">
                  /
                </span>
              </>
            )}
            {name}
          </p>
          <div className="pointer-events-auto">
            <p className="text-lg text-silver lg:text-xl">{intro}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
