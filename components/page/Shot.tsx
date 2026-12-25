"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import type { FormName } from "@/components/three/forms";
import { images, type ImageKey } from "@/lib/images";

const PlateForm = dynamic(() => import("@/components/three/PlateForm"), { ssr: false });

type Props = { name: ImageKey; form?: FormName; seat?: { x?: number; y?: number; zoom?: number; tallX?: number; tallY?: number }; sizes?: string; preload?: boolean; position?: string };

/** Fills its frame with the page's photograph, or with a sculpture until there is one. */
export function Shot({ name, form, seat = { x: 0, y: 0, tallX: 0, tallY: 0 }, sizes = "(min-width: 1024px) 100vw, 180vw", preload, position = "" }: Props) {
  const shot = images[name];
  if (shot) return <Image src={shot.src} alt={shot.alt} fill sizes={sizes} preload={preload} style={{ objectPosition: shot.focus }} className={`object-cover ${position}`} />;
  return form ? <PlateForm forms={[form]} {...seat} /> : null;
}
