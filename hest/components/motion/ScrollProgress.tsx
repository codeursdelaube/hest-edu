"use client";

import { useRef } from "react";
import { gsap, useMotion } from "./useMotion";

/** Fine barre de progression de lecture, logée au bas de la capsule de navigation. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useMotion(bar, () => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    });
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-8 -bottom-px h-[3px] overflow-hidden rounded-full"
      aria-hidden="true"
    >
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-plum to-orchid" />
    </div>
  );
}
