/** Wordmark: an open metal ring around a lit core, then the name. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-0.03em] [font-stretch:118%] ${className}`}>
      <svg viewBox="0 0 28 28" className="size-6" aria-hidden="true">
        <path d="M20.4 5.6A10.5 10.5 0 1 0 24.5 14" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="14" cy="14" r="3.6" fill="var(--color-volt)" />
      </svg>
      aigenieus
    </span>
  );
}
