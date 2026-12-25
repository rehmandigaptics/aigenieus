"use client";

import { useRef, useState } from "react";
import { Field } from "@/components/ui/Field";
import { MessageReady } from "@/components/ui/MessageReady";
import { checkEmail, problems, required } from "@/lib/forms";

const topics = ["A new project", "An existing system", "Working at aigenieus", "Something else"];
const services = ["AI agents", "Automation", "Generative AI", "Assistants", "Custom software", "Strategy", "Not sure yet"];
type Key = "name" | "email" | "message";
const empty: Record<Key, string> = { name: "", email: "", message: "" };

const check = (v: Record<Key, string>) =>
  problems<Key>({
    name: required(v.name, "Tell us what to call you."),
    email: checkEmail(v.email),
    message: v.message.trim().length < 10 ? "Add a sentence or two so the right person can reply." : undefined,
  });

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState(topics[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [ready, setReady] = useState(false);
  const errors = check(values);

  const asks = topic === topics[0] || topic === topics[1];

  if (ready) {
    return <MessageReady subject={`${topic}: ${values.name}`} body={`${asks && picked.length ? `Interested in: ${picked.join(", ")}\n\n` : ""}${values.message.trim()}\n\n${values.name}\n${values.email}`} onBack={() => setReady(false)} />;
  }

  const bind = (key: Key) => ({
    name: key,
    value: values[key],
    good: !!values[key] && !errors[key],
    error: touched[key] ? errors[key] : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
    onBlur: () => values[key] && setTouched((t) => ({ ...t, [key]: true })),
  });

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched({ name: true, email: true, message: true });
        const first = Object.keys(errors)[0];
        if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
        else setReady(true);
      }}
    >
      <fieldset>
        <legend className="text-silver">What’s it about?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
              <span className="block rounded-full border border-gunmetal px-5 py-2.5 transition-colors duration-300 hover:border-steel peer-checked:border-volt peer-checked:bg-volt peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-volt">{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo motion-reduce:transition-none ${asks ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`} inert={!asks}>
        <fieldset className="min-w-0 overflow-hidden">
          <legend className="pt-10 text-silver">Which of these sound right? Pick any.</legend>
          <div className="mt-3">
            {services.map((s) => {
              const on = picked.includes(s);
              return (
                <label key={s} className="group relative flex cursor-pointer items-center justify-between gap-6 overflow-hidden border-b border-gunmetal px-1 py-2 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-volt">
                  <input type="checkbox" name="service" value={s} checked={on} onChange={() => setPicked((p) => (on ? p.filter((x) => x !== s) : [...p, s]))} className="sr-only" />
                  <span aria-hidden="true" className={`absolute inset-0 origin-left bg-volt transition-transform duration-700 ease-out-expo motion-reduce:transition-none ${on ? "" : "scale-x-0"}`} />
                  <span className={`display relative text-[clamp(1.6rem,3vw,3.4rem)] transition-[color,translate] duration-500 ease-out-expo ${on ? "translate-x-3 text-white" : "group-hover:translate-x-3"}`}>{s}</span>
                  <svg viewBox="0 0 20 20" className={`relative mr-2 size-6 transition-[rotate,color] duration-500 ease-out-expo ${on ? "rotate-45 text-white" : "text-steel"}`} aria-hidden="true">
                    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
      <div className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        <Field label="Your name" autoComplete="name" {...bind("name")} />
        <Field label="Email" type="email" inputMode="email" autoComplete="email" {...bind("email")} />
        <div className="sm:col-span-2">
          <Field multiline label="Your message" {...bind("message")} />
        </div>
      </div>
      <button type="submit" className="mt-6 rounded-full bg-volt px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-frost hover:text-void">
        Prepare message
      </button>
      <p className="mt-4 max-w-md text-steel">This opens in your own email app, so you’ll have a copy.</p>
    </form>
  );
}
