"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { CONTACT_HREF } from "@/lib/content";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mainNav } from "@/lib/site";

export function Navbar() {
  // The GitHub Pages build adds a trailing slash to every address.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [seen, setSeen] = useState(pathname);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const closing = useRef<number>(undefined);

  // Any navigation closes whatever was open.
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(false);
    setPanel(null);
    setHidden(false);
  }

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setSolid(y > 60);
        setHidden(y > 500 && self.direction === 1);
        if (y > 500 && self.direction === 1) setPanel(null);
        if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
      },
    });
  });

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLElement>(`[data-opens="${panel}"]`)?.focus();
      setPanel(null);
    };
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("focusin", outside);
    };
  }, [panel]);

  const hold = (e: React.PointerEvent, label: string | null) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setPanel(label), label ? 60 : 220);
  };
  const keep = (e: React.PointerEvent) => e.pointerType === "mouse" && window.clearTimeout(closing.current);
  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={header}
      onPointerLeave={(e) => hold(e, null)}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo [view-transition-name:site-header] focus-within:translate-y-0 ${
        hidden && !open && !panel ? "-translate-y-full" : ""
      }`}
    >
      <div
        className={`gutter relative z-10 flex items-center justify-between py-4 transition-colors duration-500 ${
          panel ? "bg-graphite" : solid && !open ? "bg-void/90 backdrop-blur-md" : ""
        }`}
      >
        <Link href="/" aria-label="aigenieus, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {mainNav.map(({ href, label, children }) => {
            const text = (
              <span className="block h-6 overflow-hidden leading-6">
                <span className={`block transition-transform duration-500 ease-out-expo group-hover:-translate-y-6 ${current(href) || panel === label ? "text-frost" : "text-silver"}`}>{label}</span>
                <span aria-hidden="true" className="block text-frost transition-transform duration-500 ease-out-expo group-hover:-translate-y-6">
                  {label}
                </span>
              </span>
            );
            return children ? (
              <button
                key={href}
                type="button"
                data-opens={label}
                aria-expanded={panel === label}
                aria-controls={`panel-${label}`}
                onPointerEnter={(e) => hold(e, label)}
                onClick={(e) => {
                  window.clearTimeout(closing.current);
                  // A mouse has already opened the panel by hovering, so a click keeps it open.
                  setPanel(panel === label && (e.nativeEvent as PointerEvent).pointerType !== "mouse" ? null : label);
                }}
                className="group flex items-center gap-1.5 py-2"
              >
                {text}
                <svg viewBox="0 0 10 6" className={`w-2.5 text-steel transition-transform duration-300 ${panel === label ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            ) : (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onPointerEnter={(e) => hold(e, null)} className="group py-2">
                {text}
              </Link>
            );
          })}
        </nav>

        <MagneticLink href={CONTACT_HREF} tone="frost" size="md" className="max-lg:hidden">
          Start a project
        </MagneticLink>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 items-center gap-3 px-2 lg:hidden"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="relative block h-2.5 w-6">
            <span className={`absolute inset-x-0 top-0 h-0.5 bg-frost transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-frost transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </span>
        </button>
        <span ref={progress} aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-volt transition-opacity ${solid && !open && !panel ? "" : "opacity-0"}`} />
      </div>

      {mainNav.map(({ href, label, children, lead }) =>
        children ? (
          <div
            key={href}
            id={`panel-${label}`}
            inert={panel !== label}
            onPointerEnter={keep}
            className={`gutter absolute inset-x-0 top-full hidden grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-[4vw] bg-graphite pb-14 pt-10 shadow-[0_60px_80px_-20px_#000] transition-[clip-path,visibility] duration-500 ease-out-expo lg:grid ${
              panel === label ? "visible [clip-path:inset(0_0_-6rem)]" : "invisible [clip-path:inset(0_0_100%)]"
            }`}
          >
            <Link href={href} className="group flex flex-col justify-between gap-10">
              <span className="display type-xl">{label}</span>
              <span className="text-silver transition-colors group-hover:text-frost">
                {lead}
                <span className="mt-1 block h-px w-28 origin-left bg-volt transition-transform duration-500 ease-out-expo group-hover:scale-x-150" />
              </span>
            </Link>
            <ul className="grid grid-cols-2 gap-x-[3vw]">
              {children.map((link) => (
                <li key={link.href} className="border-t border-gunmetal">
                  <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="group block py-4">
                    <span className="block text-xl font-semibold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-2">{link.label}</span>
                    <span className="mt-0.5 block text-steel transition-colors group-hover:text-silver">{link.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null,
      )}

      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={`gutter fixed inset-x-0 top-0 flex h-dvh flex-col justify-between overflow-y-auto bg-graphite pb-8 pt-24 transition-[clip-path,visibility] duration-700 ease-out-expo lg:hidden ${
          open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {mainNav.map(({ href, label, children, lead }) =>
            children ? (
              <details key={href} name="mobile-nav" className="group">
                <summary className="display flex cursor-pointer list-none items-center justify-between py-3 text-4xl [&::-webkit-details-marker]:hidden">
                  {label}
                  <svg viewBox="0 0 20 20" className="size-6 text-steel transition-transform duration-500 ease-out-expo group-open:rotate-45" aria-hidden="true">
                    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </summary>
                <ul className="border-l-2 border-volt pb-1 pl-5">
                  {[...children, { href, label: lead! }].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={() => setOpen(false)} className="block py-2.5 text-lg text-silver">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="display py-3 text-4xl">
                {label}
              </Link>
            ),
          )}
          <Link href="/faqs" onClick={() => setOpen(false)} className="display py-3 text-4xl">
            FAQs
          </Link>
        </nav>
        <MagneticLink href={CONTACT_HREF} className="mt-8 w-full">
          Start a project
        </MagneticLink>
      </div>
    </header>
  );
}
