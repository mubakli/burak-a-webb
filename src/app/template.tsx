import { ViewTransition } from "react";

/** Remounts on every page change, so the old page leaves and the new one enters. */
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
