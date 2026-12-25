import type { ComponentProps } from "react";

type Common = { label: string; name: string; error?: string; hint?: string; good?: boolean };
type Props = Common & ({ multiline?: false } & Omit<ComponentProps<"input">, "name"> | ({ multiline: true } & Omit<ComponentProps<"textarea">, "name">));

/** Large underlined field with its own error message. */
export function Field({ label, name, error, hint, good, ...rest }: Props) {
  const { multiline, ...input } = rest;
  const shared = {
    id: name,
    name,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${name}-error` : hint ? `${name}-hint` : undefined,
    className: `block w-full resize-none border-b-2 bg-transparent py-3 text-xl transition-colors duration-300 placeholder:text-[#6d7684] focus:outline-none lg:text-2xl ${error ? "border-ultra" : "border-gunmetal hover:border-steel"}`,
  };
  return (
    <div className="group/field">
      <label htmlFor={name} className="text-silver">
        {label}
      </label>
      <div className="relative">
      {multiline ? <textarea rows={4} {...(input as ComponentProps<"textarea">)} {...shared} /> : <input {...(input as ComponentProps<"input">)} {...shared} />}
        <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-out-expo group-focus-within/field:scale-x-100 motion-reduce:transition-none ${error ? "bg-ultra" : "bg-volt"}`} />
        {good && !error && (
          <svg viewBox="0 0 20 20" className="fade-in absolute right-0 top-4 size-6" aria-hidden="true">
            <path d="m3 10.5 5 5L17.5 5" fill="none" stroke="var(--color-volt)" strokeWidth="3" />
          </svg>
        )}
      </div>
      <p key={error ?? "hint"} id={error ? `${name}-error` : `${name}-hint`} className={`mt-2 min-h-6 ${error ? "nudge font-medium text-ultra" : "text-steel"}`}>
        {error ?? hint}
      </p>
    </div>
  );
}
