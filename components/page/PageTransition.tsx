import { ViewTransition } from "react";

/** Lifts the old page away and raises the new one. Styled in globals.css. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
