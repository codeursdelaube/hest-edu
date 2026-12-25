"use client";

import { useCallback, useEffect, useState } from "react";
import { Snowflake, Sparkles } from "lucide-react";
import { useHolidaySeason } from "@/hooks/useHolidaySeason";
import ChristmasGarland from "./ChristmasGarland";
import ChristmasSnow from "./ChristmasSnow";
import ChristmasSplash from "./ChristmasSplash";

const SPLASH_STORAGE_KEY = "hest-holiday-splash-2026-seen";

/**
 * Orchestre le thème de Noël côté client :
 * - Pose/retire `data-holiday="christmas"` sur `<html>`.
 * - Affiche la guirlande supérieure, la neige légère et le splash screen une fois par session.
 * - Fournit un contrôle flottant discret en bas à gauche pour revoir le splash ou couper la neige.
 */
export default function HolidayLayer() {
  const isHoliday = useHolidaySeason();
  const [splashOpen, setSplashOpen] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isHoliday) {
      html.setAttribute("data-holiday", "christmas");
      const frame = requestAnimationFrame(() => {
        try {
          if (!sessionStorage.getItem(SPLASH_STORAGE_KEY)) {
            setSplashOpen(true);
          }
        } catch {
          setSplashOpen(true);
        }
      });
      return () => {
        cancelAnimationFrame(frame);
        html.removeAttribute("data-holiday");
      };
    }

    html.removeAttribute("data-holiday");
    return () => {
      html.removeAttribute("data-holiday");
    };
  }, [isHoliday]);

  const closeSplash = useCallback(() => {
    setSplashOpen(false);
    try {
      sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
    } catch {
      /* sessionStorage indisponible */
    }
  }, []);

  if (!isHoliday) return null;

  return (
    <>
      <ChristmasGarland variant="top" />
      <ChristmasSnow enabled={snowEnabled} />
      <ChristmasSplash open={splashOpen} onClose={closeSplash} />

      {/* Bouton flottant discret en bas à gauche */}
      <div className="no-print fixed bottom-4 left-4 z-40 flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-plum-night/90 p-1.5 text-white shadow-[0_14px_32px_-12px_rgba(18,6,31,0.85)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => setSplashOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-white/10 hover:text-white"
          title="Revoir l'animation des fêtes"
        >
          <Sparkles className="size-3.5 text-amber-300" aria-hidden="true" />
          <span>Joyeuses fêtes</span>
        </button>
        <button
          type="button"
          onClick={() => setSnowEnabled((prev) => !prev)}
          aria-pressed={snowEnabled}
          aria-label={snowEnabled ? "Désactiver la neige" : "Activer la neige"}
          title={snowEnabled ? "Désactiver la neige" : "Activer la neige"}
          className={`grid size-7 place-items-center rounded-full transition-colors ${
            snowEnabled
              ? "bg-amber-300/20 text-amber-200 hover:bg-amber-300/30"
              : "text-white/55 hover:bg-white/10 hover:text-white"
          }`}
        >
          <Snowflake className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
