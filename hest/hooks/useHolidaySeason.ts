"use client";

import { useEffect, useState } from "react";
import { getMsUntilHolidayEnd, isHolidaySeason } from "@/lib/holiday";

const MAX_TIMEOUT_MS = 24 * 60 * 60 * 1000; // 24 h pour éviter la limite 32 bits de setTimeout

/**
 * Hook client vérifiant si la période des fêtes est active (avant le 2 janvier 2027 à 00:00:00 heure locale).
 * Se met à jour automatiquement à l'échéance exacte, même sans rechargement de la page.
 * Retourne `false` au premier rendu SSR afin d'éviter tout décalage d'hydratation sur un build statique.
 */
export function useHolidaySeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const sync = () => {
      const now = new Date();
      const stillHoliday = isHolidaySeason(now);
      setActive(stillHoliday);

      if (!stillHoliday) return;

      const remaining = getMsUntilHolidayEnd(now);
      const delay = Math.min(remaining + 50, MAX_TIMEOUT_MS);
      timer = setTimeout(sync, delay);
    };

    sync();

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        if (timer) clearTimeout(timer);
        sync();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return active;
}
