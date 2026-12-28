"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { FormName } from "./forms";

const PlateForm = dynamic(() => import("./PlateForm"), { ssr: false });

/** A sculpture further down the page. Built only as the visitor nears it, so arrival stays quick. */
export function LateForm({ form, className = "" }: { form: FormName; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watch.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    watch.observe(host.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={host} aria-hidden="true" className={className}>
      {near && <PlateForm forms={[form]} x={0} y={0} tallX={0} tallY={0} />}
    </div>
  );
}
