"use client";

import { useRef } from "react";
import { gsap, useMotion } from "./useMotion";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** Compteur : la valeur finale est rendue côté serveur (lisible sans JS), puis animée au scroll. */
export default function CountUp({ value, prefix = "", suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, () => {
    const el = ref.current;
    if (!el) return;
    const state = { v: 0 };
    el.textContent = `${prefix}0${suffix}`;
    gsap.to(state, {
      v: value,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
      },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    return () => {
      el.textContent = `${prefix}${value}${suffix}`;
    };
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
