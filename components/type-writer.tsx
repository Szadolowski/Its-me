"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function AboutTypeWriter({ texts }: { texts: readonly [string, ...string[]] }) {
  const [position, setPosition] = useState({ line: 0, characters: 0 });
  const reducedMotion = useReducedMotion();
  const activeText = texts[position.line];

  useEffect(() => {
    if (reducedMotion) return;
    const complete = position.characters >= activeText.length;
    const timer = window.setTimeout(() => {
      setPosition(complete
        ? { line: (position.line + 1) % texts.length, characters: 0 }
        : { ...position, characters: position.characters + 1 });
    }, complete ? 1800 : 90);
    return () => window.clearTimeout(timer);
  }, [activeText, position, reducedMotion, texts.length]);

  return (
    <span aria-hidden>
      <span className="motion-reduce:hidden">{activeText.slice(0, position.characters)}</span>
      <span className="hidden motion-reduce:inline">{texts[0]}</span>
      <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-custom-addition align-middle motion-reduce:hidden" />
    </span>
  );
}
