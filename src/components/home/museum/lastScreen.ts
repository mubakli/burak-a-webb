"use client";

import { useLayoutEffect } from "react";

/** The project page being left in this very navigation, if any. */
let left: string | null = null;

export const screenJustLeft = () => left;

/** Lets the home page pull back out of the screen the visitor was looking at. */
export function MarkScreen({ slug }: { slug: string }) {
  useLayoutEffect(
    () => () => {
      left = slug;
      window.setTimeout(() => { left = null; }, 0);
    },
    [slug],
  );
  return null;
}
