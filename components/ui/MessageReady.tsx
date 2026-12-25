"use client";

import { useEffect, useRef, useState } from "react";
import { HexGlyph } from "@/components/ui/HexGlyph";
import { CONTACT_EMAIL } from "@/lib/content";
import { mailto } from "@/lib/forms";

/** The last step of either form: the visitor sends the message themselves. */
export function MessageReady({ subject, body, onBack }: { subject: string; body: string; onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState("");
  useEffect(() => heading.current?.focus(), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied("Copied. Paste it into an email to us.");
    } catch {
      setCopied("Copying was blocked. Select the text above instead.");
    }
  };

  return (
    <div className="fade-in grid gap-10 sm:grid-cols-[1fr_9rem] lg:grid-cols-[1fr_13rem]">
      <div>
        <h2 ref={heading} tabIndex={-1} className="display type-lg focus:outline-none">
          Your message is ready
        </h2>
        <p className="mt-5 max-w-lg text-lg text-silver">
          One step left: send it from your own email, to <span className="text-frost">{CONTACT_EMAIL}</span>. Nothing has been sent or stored by this site.
        </p>
        <pre className="mt-7 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl bg-gunmetal p-5 font-[inherit] text-silver" data-lenis-prevent tabIndex={0}>
          {body}
        </pre>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={mailto(subject, body)} className="rounded-full bg-volt px-7 py-3.5 text-lg font-medium text-white transition-colors hover:bg-frost hover:text-void">
            Open in email
          </a>
          <button type="button" onClick={copy} className="rounded-full border border-steel/50 px-6 py-3.5 transition-colors hover:border-frost">
            Copy the text
          </button>
          <button type="button" onClick={onBack} className="px-4 py-3.5 text-silver transition-colors hover:text-frost">
            Make a change
          </button>
        </div>
        <p role="status" className="mt-4 min-h-6 text-steel">
          {copied}
        </p>
      </div>
      <HexGlyph name="check" className="w-32 max-sm:order-first sm:w-full" />
    </div>
  );
}
