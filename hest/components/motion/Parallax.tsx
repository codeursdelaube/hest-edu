"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useMotion } from "./useMotion";

type Props = {
  children: ReactNode;
  className?: string;
  /** Amplitude du décalage en % de la hauteur. */
  amount?: number;
  /** Dévoile le cadre avec un volet au scroll. */
  reveal?: boolean;
};

/** Cadre à débordement masqué : le contenu (image) glisse doucement au scroll. */
export default function Parallax({
  children,
  className = "",
  amount = 9,
  reveal = true,
}: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useMotion(frame, () => {
    if (!frame.current || !inner.current) return;
    if (reveal) {
      gsap.from(frame.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: { trigger: frame.current, start: "top 85%", once: true },
      });
    }
    gsap.fromTo(
      inner.current,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: {
          trigger: frame.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 -inset-y-[12%]">
        {children}
      </div>
    </div>
  );
}
