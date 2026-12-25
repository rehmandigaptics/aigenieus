"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { images, type ImageKey } from "@/lib/images";
import { industryLinks } from "@/lib/site";

const details = [
  "Referrals sorted, notes drafted and appointments confirmed, with every clinical decision left to clinicians.",
  "Enquiries answered at any hour, viewings arranged and paperwork chased, so agents can spend the day with people.",
  "Product questions, stock and returns handled in one flow, from the first click to the parcel that comes back.",
  "Statements matched and documents checked, with a trail that shows how each figure was reached.",
  "Lesson materials adapted, admin reduced and student questions answered, with teachers in charge of teaching.",
  "Past work made searchable, documents compared and time recorded, without confidential files leaving your control.",
];
const shots: ImageKey[] = ["dirHealthcare", "dirRealEstate", "dirEcommerce", "dirFinance", "dirEducation", "dirProfessional"];
const tones = ["#c6ccd5", "#1d2027", "#17306f", "#343a45", "#f1f4f8", "#0e1014"];
const dark = [false, true, true, true, false, true];

/** Six upright sheets; the one in focus slides open. */
export function IndustryColumns() {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex flex-col gap-0.5 lg:h-[max(32rem,86svh)] lg:flex-row">
      {industryLinks.map((item, i) => {
        const on = i === active;
        const shot = images[shots[i]];
        return (
          <li
            key={item.href}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="relative overflow-hidden transition-[flex-grow] duration-1000 ease-out-expo motion-reduce:transition-none lg:w-0"
            style={{ backgroundColor: tones[i], color: dark[i] || shot ? "#f1f4f8" : "#050608", flexGrow: on ? 6 : 1 }}
          >
            {shot && (
              <div className={`absolute inset-0 transition-[opacity,scale] duration-1000 ease-out-expo lg:left-1/2 lg:w-[62vw] lg:-translate-x-1/2 ${on ? "" : "lg:scale-110 lg:opacity-55"}`}>
                <Image src={shot.src} alt="" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-void/85 via-void/25 to-void/60" />
              </div>
            )}
            <Link href={item.href} onFocus={() => setActive(i)} className={`relative block h-full p-6 ${shot ? "max-lg:flex max-lg:min-h-72 max-lg:flex-col max-lg:justify-end" : ""} focus-visible:-outline-offset-4 focus-visible:outline-frost lg:absolute lg:inset-0 lg:p-0`}>
              <span className={`display block text-[clamp(1.9rem,8.6vw,3.4rem)] transition-[opacity,translate] duration-700 ease-out-expo lg:absolute lg:bottom-8 lg:left-8 lg:w-[52vw] lg:text-[clamp(3rem,6.2vw,7.5rem)] ${on ? "lg:delay-150" : "lg:translate-y-10 lg:opacity-0"}`}>
                {item.label}
              </span>
              <span className={`mt-3 block max-w-md text-lg transition-opacity duration-500 lg:absolute lg:left-8 lg:top-8 lg:mt-0 lg:w-[26rem] lg:text-xl ${on ? "lg:delay-300" : "lg:opacity-0"}`}>{details[i]}</span>
              <span aria-hidden="true" className={`absolute bottom-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-xl font-semibold tracking-tight transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 lg:block ${on ? "opacity-0" : "delay-200"}`}>
                {item.label}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
