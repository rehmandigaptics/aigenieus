import Image from "next/image";
import Link from "next/link";
import { RisingWordmark } from "@/components/ui/RisingWordmark";
import { CONTACT_EMAIL } from "@/lib/content";
import { companyLinks, industryLinks, legalLinks, solutionLinks } from "@/lib/site";

const columns = [
  { title: "Solutions", href: "/solutions", links: solutionLinks },
  { title: "Industries", href: "/industries", links: industryLinks },
  { title: "Company", links: companyLinks },
];

export function Footer() {
  return (
    <footer className="pt-20 lg:pt-28">
      <div className="gutter grid gap-14 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-[5vw]">
        <a href={`mailto:${CONTACT_EMAIL}`} className="display self-start text-[clamp(1.5rem,2.9vw,3rem)] transition-colors hover:text-volt">
          {CONTACT_EMAIL}
        </a>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1.35fr_1fr_0.8fr] sm:gap-x-10">
          {columns.map(({ title, href, links }) => (
            <div key={title} className="max-sm:first:col-span-2">
              <p className="pb-2 font-semibold">{href ? <Link href={href} className="transition-colors hover:text-volt">{title}</Link> : title}</p>
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block py-1.5 text-steel transition-colors hover:text-frost">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="gutter mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-8 text-sm text-steel lg:mt-24">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <p>© 2026 aigenieus</p>
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-frost">
              {link.label}
            </Link>
          ))}
        </div>
        <a
          href="https://360growthlab.com/"
          target="_blank"
          rel="noopener"
          className="group flex items-center gap-3.5 transition-colors hover:text-frost max-sm:order-first max-sm:w-full"
        >
          Powered by
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/360growthlab.avif`}
            alt="360GrowthLab (opens in a new tab)"
            width={256}
            height={68}
            unoptimized
            className="h-[34px] w-auto transition-transform duration-500 ease-out-expo group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </a>
        <a href="#main" className="transition-colors hover:text-frost">
          Back to top
        </a>
      </div>
      <RisingWordmark />
    </footer>
  );
}
