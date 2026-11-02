"use client";

import { useRef, type ElementType } from "react";
import { gsap, useMotion } from "./useMotion";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "load" : joue au chargement (hero). "scroll" : à l'entrée dans l'écran. */
  trigger?: "load" | "scroll";
  delay?: number;
  /** Mots affichés en dégradé de marque. */
  highlight?: string[];
};

/**
 * Titre révélé mot à mot derrière un masque.
 * Le texte complet reste lisible par les lecteurs d'écran (sr-only) ; la version découpée est aria-hidden.
 */
export default function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  trigger = "scroll",
  delay = 0,
  highlight = [],
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useMotion(ref, () => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll(".split-word");
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(
      targets,
      { yPercent: 115 },
      {
        yPercent: 0,
        duration: 1.05,
        ease: "power4.out",
        stagger: 0.06,
        delay,
        scrollTrigger:
          trigger === "scroll"
            ? { trigger: el, start: "top 88%", once: true }
            : undefined,
      }
    );
  });

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="split-mask">
              <span
                className={`split-word ${
                  highlight.includes(word.replace(/[.,]/g, "")) ? "text-gradient" : ""
                }`}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
