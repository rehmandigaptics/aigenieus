import Link from "next/link";
import type { SiteLink } from "@/lib/site";

/** One line drawing per page, on a 24 by 24 grid. */
const icons: Record<string, string> = {
  "/solutions/ai-agent-development": "M12 3v3M6 8.5A2.5 2.5 0 0 1 8.5 6h7A2.5 2.5 0 0 1 18 8.5v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 13.5zM9.5 10.5v1M14.5 10.5v1M3 10v3M21 10v3M8 20h8",
  "/solutions/business-process-automation": "M3 5h6v5H3zM15 14h6v5h-6zM9 7.5h6a3 3 0 0 1 3 3V14M15.5 11.5 18 14l2.5-2.5",
  "/solutions/generative-ai": "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3M5 4v4M3 6h4M19 15v4M17 17h4",
  "/solutions/chatbots-virtual-assistants": "M4 5h12v9H9l-3.5 3v-3H4zM19 9h1.5v9H19v2.5L16 18h-5",
  "/solutions/custom-ai-software": "M3 5h18v14H3zM3 9h18M9.5 12 7.5 14l2 2M14.5 12l2 2-2 2",
  "/solutions/ai-consulting-strategy": "M5 21V4M5 5h13l-3 4 3 4H5",
  "/industries/healthcare": "M12 20S4 15 4 9.5A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 8 2C20 15 12 20 12 20zM12 10v5M9.5 12.5h5",
  "/industries/real-estate": "M4 11 12 4.5 20 11M6 9.5V20h12V9.5M10 20v-5.5h4V20",
  "/industries/ecommerce": "M5 8h14l1 12H4zM8.5 11V7a3.5 3.5 0 0 1 7 0v4",
  "/industries/finance": "M4 20h16M6 20v-6M10.5 20V10M15 20v-8M19 20V5M5 8l5-4 4 3 5-4",
  "/industries/education": "M12 5 2.5 9.5 12 14l9.5-4.5zM6 11.5V16c2 2 10 2 12 0v-4.5M21.5 9.5V15",
  "/industries/professional-services": "M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2",
};

type Props = { id: string; label: string; href: string; lead: string; links: SiteLink[]; open: boolean; pathname: string; onPointerEnter: (e: React.PointerEvent) => void };

/** The panel under the main menu: the section itself on the left, its pages as cards beside it. */
export function MenuPanel({ id, label, href, lead, links, open, pathname, onPointerEnter }: Props) {
  return (
    <div
      id={id}
      inert={!open}
      onPointerEnter={onPointerEnter}
      className={`gutter absolute inset-x-0 top-full hidden grid-cols-[minmax(0,3fr)_minmax(0,9fr)] gap-3 bg-graphite pb-8 pt-3 shadow-[0_60px_80px_-20px_#000] transition-[clip-path,visibility] duration-500 ease-out-expo lg:grid ${
        open ? "visible [clip-path:inset(0_0_-6rem)]" : "invisible [clip-path:inset(0_0_100%)]"
      }`}
    >
      <Link href={href} className="blue group flex flex-col justify-between gap-10 rounded-2xl p-6 xl:p-8">
        <span className="display text-[clamp(1.8rem,3.2vw,4rem)]">{label}</span>
        <span className="flex items-center justify-between gap-3 text-lg font-medium leading-tight">
          {lead}
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0b1430] transition-colors duration-300 group-hover:bg-volt group-hover:text-white">
            <Arrow />
          </span>
        </span>
      </Link>
      <ul className="grid auto-rows-fr grid-cols-3 gap-3">
        {links.map((link) => {
          const here = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={here ? "page" : undefined}
                className={`group flex h-full flex-col gap-5 rounded-2xl p-5 transition-colors duration-300 hover:bg-[#1a2a5e] focus-visible:bg-[#1a2a5e] xl:p-6 ${here ? "bg-[#1a2a5e]" : "bg-gunmetal"}`}
              >
                <span className="flex items-start justify-between">
                  <span className={`grid size-11 place-items-center rounded-xl text-white transition-colors duration-300 group-hover:bg-volt group-focus-visible:bg-volt ${here ? "bg-volt" : "bg-white/10"}`}>
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={icons[link.href]} />
                    </svg>
                  </span>
                  <span className="-translate-x-2 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                    <Arrow />
                  </span>
                </span>
                <span>
                  <span className="block text-lg font-semibold leading-tight tracking-tight xl:text-xl">{link.label}</span>
                  <span className="mt-1.5 block leading-snug text-silver">{link.note}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
