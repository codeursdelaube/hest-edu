"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useMotion } from "./useMotion";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  /** Anime chaque enfant direct l'un après l'autre. */
  stagger?: number;
  direction?: "up" | "left" | "right" | "fade";
};

export default function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 32,
  stagger,
  direction = "up",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, () => {
    const el = ref.current;
    if (!el) return;
    const targets = stagger ? Array.from(el.children) : el;
    const from: gsap.TweenVars = { autoAlpha: 0 };
    if (direction === "up") from.y = y;
    if (direction === "left") from.x = -y;
    if (direction === "right") from.x = y;
    gsap.from(targets, {
      ...from,
      duration: 0.95,
      delay,
      ease: "power3.out",
      stagger: stagger ?? 0,
      clearProps: "transform",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
