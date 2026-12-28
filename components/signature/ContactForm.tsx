"use client";

import { useRef, useState, type ComponentProps, type ReactNode } from "react";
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

const box = "block w-full rounded-xl border bg-white px-4 text-lg text-frost transition-[border-color,box-shadow] duration-200 focus:border-volt focus:outline-none focus:ring-3 focus:ring-volt/25";
const edge = (error?: string) => (error ? "border-ultra" : "border-[#8c95a3] hover:border-steel");

function Row({ name, label, error, wide, children }: { name: string; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}>
      <label htmlFor={name} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 font-medium text-ultra">
          {error}
        </p>
      )}
    </div>
  );
}

function Dropdown({ className = "", ...rest }: ComponentProps<"select">) {
  return (
    <span className="relative block">
      <select {...rest} className={`${box} ${edge()} h-14 cursor-pointer appearance-none pr-12 ${className}`} />
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

/** A short, plain form: two dropdowns, two lines and a message. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState(topics[0]);
  const [service, setService] = useState("");
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [ready, setReady] = useState(false);
  const errors = check(values);

  const asks = topic === topics[0] || topic === topics[1];

  if (ready) {
    return <MessageReady subject={`${topic}: ${values.name}`} body={`${asks && service ? `Interested in: ${service}\n\n` : ""}${values.message.trim()}\n\n${values.name}\n${values.email}`} onBack={() => setReady(false)} />;
  }

  const errorOf = (key: Key) => (touched[key] ? errors[key] : undefined);
  const bind = (key: Key) => ({
    id: key,
    name: key,
    value: values[key],
    "aria-invalid": !!errorOf(key),
    "aria-describedby": errorOf(key) ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Row name="topic" label="What’s it about?" wide={!asks}>
          <Dropdown id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Dropdown>
        </Row>
        {asks && (
          <Row name="service" label="What do you need? (optional)">
            <Dropdown id="service" name="service" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Choose one</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Dropdown>
          </Row>
        )}
        <Row name="name" label="Your name" error={errorOf("name")}>
          <input autoComplete="name" {...bind("name")} className={`${box} ${edge(errorOf("name"))} h-14`} />
        </Row>
        <Row name="email" label="Email" error={errorOf("email")}>
          <input type="email" inputMode="email" autoComplete="email" {...bind("email")} className={`${box} ${edge(errorOf("email"))} h-14`} />
        </Row>
        <Row name="message" label="Your message" error={errorOf("message")} wide>
          <textarea rows={5} {...bind("message")} className={`${box} ${edge(errorOf("message"))} resize-y py-3.5`} />
        </Row>
      </div>
      <button type="submit" className="mt-8 rounded-full bg-volt px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-frost hover:text-void">
        Prepare message
      </button>
      <p className="mt-4 max-w-md text-steel">This opens in your own email app, so you’ll have a copy.</p>
    </form>
  );
}
