"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import ChristmasGarland from "./ChristmasGarland";
import ChristmasTreeSvg from "./ChristmasTreeSvg";

type Props = {
  open: boolean;
  onClose: () => void;
};

const AUTO_CLOSE_MS = 7500;

const sparkles = [
  { top: "16%", left: "12%", delay: "0s" },
  { top: "24%", left: "84%", delay: "0.5s" },
  { top: "38%", left: "22%", delay: "1.1s" },
  { top: "68%", left: "15%", delay: "0.8s" },
  { top: "74%", left: "82%", delay: "0.3s" },
  { top: "55%", left: "90%", delay: "1.4s" },
  { top: "20%", left: "50%", delay: "0.9s" },
];

export default function ChristmasSplash({ open, onClose }: Props) {
  const enterBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    enterBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(onClose, reduceMotion ? 4500 : AUTO_CLOSE_MS);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timeout);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hest-holiday-title"
      className="no-print fixed inset-0 z-[60] flex flex-col justify-between overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(60rem 36rem at 80% 10%, rgba(123, 42, 135, 0.55), transparent 60%), radial-gradient(46rem 34rem at 15% 85%, rgba(6, 95, 70, 0.48), transparent 60%), radial-gradient(30rem 20rem at 50% 45%, rgba(245, 158, 11, 0.16), transparent 65%), #12061f",
      }}
    >
      {/* Guirlande supérieure */}
      <ChristmasGarland variant="top" />

      {/* Paillettes scintillantes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="holiday-sparkle absolute size-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,224,71,0.9)]"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      {/* Bouton fermer discret en haut à droite */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer l'écran d'accueil festif"
        className="absolute right-4 top-10 z-20 grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-plum-deep sm:right-8 sm:top-12"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      {/* Contenu central */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-5 py-8">
        <div className="flex w-full items-center justify-center gap-6 lg:gap-12">
          {/* Sapin gauche (desktop) */}
          <div className="holiday-float hidden shrink-0 lg:block">
            <ChristmasTreeSvg size="lg" />
          </div>

          {/* Bloc central */}
          <div className="flex max-w-2xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-200 backdrop-blur-md sm:text-sm">
              <Sparkles className="size-4 text-amber-300" aria-hidden="true" />
              Joyeuses fêtes de fin d’année
            </span>

            {/* Sapins compacts sur mobile */}
            <div className="mt-5 flex items-center justify-center gap-4 lg:hidden">
              <ChristmasTreeSvg size="sm" />
              <ChristmasTreeSvg size="sm" />
            </div>

            <h1
              id="hest-holiday-title"
              className="holiday-shimmer mt-6 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight"
            >
              Bienvenue à la HEST
            </h1>

            <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
              École des Hautes Études de Sciences et Technologies · Lomé, Togo
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                ref={enterBtnRef}
                type="button"
                onClick={onClose}
                className="btn-hest bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-8 text-plum-night shadow-[0_18px_40px_-14px_rgba(245,158,11,0.75)] hover:brightness-105"
              >
                Entrer sur le site
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-white/60">
                Appuyez sur Entrée ou Échap pour continuer
              </p>
            </div>
          </div>

          {/* Sapin droit (desktop) */}
          <div className="holiday-float hidden shrink-0 lg:block" style={{ animationDelay: "0.8s" }}>
            <ChristmasTreeSvg size="lg" />
          </div>
        </div>
      </div>

      {/* Barre de progression auto-fermeture (7,5 s) */}
      <div className="relative z-10 w-full bg-white/10">
        <div
          className="holiday-progress h-1 w-full origin-left bg-gradient-to-r from-plum via-amber-300 to-emerald-400"
          style={{ animationDuration: `${AUTO_CLOSE_MS}ms` }}
        />
      </div>
    </div>
  );
}
