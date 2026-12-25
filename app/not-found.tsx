import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { mainNav } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found | aigenieus" };

export default function NotFound() {
  return (
    <main id="main">
      <PageHero name="Error 404" title={["This part", "came loose"]} intro="The page you wanted isn’t here. It may have moved, or the link may have a typo." form="broken">
        <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-lg">
          {[{ href: "/", label: "Home" }, ...mainNav].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block py-1 underline decoration-volt decoration-2 underline-offset-[6px] transition-colors hover:text-volt">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>
    </main>
  );
}
