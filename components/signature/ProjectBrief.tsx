"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Field } from "@/components/ui/Field";
import { MessageReady } from "@/components/ui/MessageReady";
import { checkEmail, problems, required } from "@/lib/forms";

const MorphField = dynamic(() => import("@/components/three/MorphField"), { ssr: false });

const goals = ["Save time on repeat work", "Answer customers faster", "Find things in our documents", "Build a new product", "Work out where to begin"];
const tools = ["Email", "Spreadsheets", "A CRM", "Accounting software", "An online shop", "Our own system", "Not sure"];
const pace = ["As soon as possible", "In the next few months", "Just exploring"];
const steps = [
  { title: "What would you like to change?", note: "Choose as many as you like." },
  { title: "Tell us about the task", note: "Write it the way you’d explain it to a new colleague." },
  { title: "What does it touch?", note: "A rough idea is fine. We’ll check the details later." },
  { title: "Who should we reply to?", note: "A person will read this and answer it." },
];
type Text = "task" | "name" | "email" | "company";

function Choice({ type, name, options, picked, onPick }: { type: "checkbox" | "radio"; name: string; options: string[]; picked: string[]; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <label key={o} className="cursor-pointer">
          <input type={type} name={name} value={o} checked={picked.includes(o)} onChange={() => onPick(o)} className="peer sr-only" />
          <span className="block rounded-full border-2 border-gunmetal px-5 py-3 text-lg transition-colors duration-300 hover:border-steel peer-checked:border-volt peer-checked:bg-volt peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-volt lg:px-7 lg:py-4 lg:text-xl">{o}</span>
        </label>
      ))}
    </div>
  );
}

/** A short brief in four steps. The particle form changes with every answer. */
export function ProjectBrief() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string[]>([]);
  const [tool, setTool] = useState<string[]>([]);
  const [when, setWhen] = useState("");
  const [text, setText] = useState<Record<Text, string>>({ task: "", name: "", email: "", company: "" });
  const [tried, setTried] = useState(false);
  const moved = useRef(false);

  const errors = [
    problems<"goal">({ goal: goal.length ? undefined : "Choose at least one to carry on." }),
    problems<"task">({ task: text.task.trim().length < 20 ? "Add a little more, a sentence or two is enough." : undefined }),
    problems<"when">({ when: required(when, "Choose a rough timing.") }),
    problems<"name" | "email">({ name: required(text.name, "Tell us your name."), email: checkEmail(text.email) }),
  ] as Record<string, string>[];
  const shown = tried ? (errors[step] ?? {}) : {};

  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = true;
  }, [step]);

  const go = (to: number) => {
    setTried(false);
    setStep(to);
  };
  const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const field = (key: Text) => ({ name: key, value: text[key], error: shown[key], onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setText((t) => ({ ...t, [key]: e.target.value })) });

  const summary = [
    `What we'd like to change: ${goal.join(", ")}`,
    `The task: ${text.task.trim()}`,
    `It touches: ${tool.join(", ") || "Not sure yet"}`,
    `Timing: ${when}`,
    `From: ${text.name}${text.company ? `, ${text.company}` : ""} (${text.email})`,
  ].join("\n\n");

  return (
    <div className="grid lg:min-h-svh lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
      <div className="gutter flex flex-col py-16 lg:py-24">
        <h2 className="text-lg font-semibold">Your project brief</h2>
        {step < 4 && (
          <div className="mt-5 flex items-center gap-4">
            <div aria-hidden="true" className="flex grow gap-1.5">
              {steps.map((s, i) => (
                <span key={s.title} className="h-1 grow overflow-hidden rounded-full bg-gunmetal">
                  <span className={`block h-full origin-left bg-volt transition-transform duration-1000 ease-out-expo ${i <= step ? "" : "scale-x-0"}`} />
                </span>
              ))}
            </div>
            <span className="text-steel">
              Step {step + 1} of {steps.length}
            </span>
          </div>
        )}

        {step === 4 ? (
          <div className="my-auto py-12">
            <MessageReady subject={`New project: ${text.company || text.name}`} body={summary} onBack={() => go(0)} />
          </div>
        ) : (
          <form
            noValidate
            className="flex grow flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              const first = Object.keys(errors[step])[0];
              if (!first) return go(step + 1);
              setTried(true);
              e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
            }}
          >
            <div key={step} className="fade-in my-auto py-12">
              <h2 ref={heading} tabIndex={-1} id="step-title" className="display type-xl max-w-[14ch] focus:outline-none">
                {steps[step].title}
              </h2>
              <p className="mt-5 text-lg text-silver">{steps[step].note}</p>
              <div role="group" aria-labelledby="step-title" className="mt-10 max-w-3xl lg:min-h-64">
                {step === 0 && <Choice type="checkbox" name="goal" options={goals} picked={goal} onPick={(v) => setGoal((g) => flip(g, v))} />}
                {step === 1 && <Field multiline label="The task" placeholder="Every Monday someone…" {...field("task")} />}
                {step === 2 && (
                  <>
                    <Choice type="checkbox" name="tool" options={tools} picked={tool} onPick={(v) => setTool((t) => flip(t, v))} />
                    <fieldset className="mt-10">
                      <legend className="mb-4 text-lg text-silver">And when would you like to begin?</legend>
                      <Choice type="radio" name="when" options={pace} picked={[when]} onPick={setWhen} />
                    </fieldset>
                  </>
                )}
                {step === 3 && (
                  <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    <Field label="Your name" autoComplete="name" {...field("name")} />
                    <Field label="Email" type="email" inputMode="email" autoComplete="email" {...field("email")} />
                    <Field label="Company (optional)" autoComplete="organization" {...field("company")} />
                  </div>
                )}
                <p role="alert" className="mt-5 min-h-6 text-ultra">
                  {shown.goal ?? shown.when}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" className="rounded-full bg-volt px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-frost hover:text-void">
                {step === 3 ? "Prepare my brief" : "Continue"}
              </button>
              {step > 0 && (
                <button type="button" onClick={() => go(step - 1)} className="px-5 py-4 text-lg text-silver transition-colors hover:text-frost">
                  Back
                </button>
              )}
            </div>
          </form>
        )}
      </div>
      <div className="relative hidden bg-graphite lg:block">
        <div className="sticky top-0 h-svh">
          <MorphField active={Math.min(step, 3)} />
        </div>
      </div>
    </div>
  );
}
