"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export { gsap, ScrollTrigger };

type MotionEnv = { desktop: boolean };

/**
 * Exécute `setup` uniquement si l'utilisateur n'a pas demandé de mouvement réduit.
 * Tout est nettoyé automatiquement (gsap.matchMedia) au démontage ou au changement de préférence.
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (env: MotionEnv) => void | (() => void),
  deps: unknown[] = []
) {
  useIsomorphicLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      (context) => {
        const { motion, desktop } = context.conditions as {
          motion: boolean;
          desktop: boolean;
        };
        if (!motion) return;
        return setup({ desktop });
      }
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
