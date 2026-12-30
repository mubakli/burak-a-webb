import { ViewTransition } from "react";

/** The root template stays mounted between two projects; this one does not. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "page-forward", "nav-back": "page-back", "enter-screen": "enter-screen", default: "page" }}
      exit={{ "nav-forward": "page-forward", "nav-back": "page-back", "enter-screen": "enter-screen", default: "page" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
