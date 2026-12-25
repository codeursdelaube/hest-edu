"use client";

import { useHolidaySeason } from "@/hooks/useHolidaySeason";
import ChristmasGarland from "./ChristmasGarland";
import ChristmasTreeSvg from "./ChristmasTreeSvg";

export function HolidaySectionDivider({
  withTrees = false,
  className = "",
}: {
  withTrees?: boolean;
  className?: string;
}) {
  const active = useHolidaySeason();
  if (!active) return null;
  return <ChristmasGarland variant="divider" withTrees={withTrees} className={className} />;
}

export function HolidayHeroDecor() {
  const active = useHolidaySeason();
  if (!active) return null;

  return (
    <div aria-hidden="true" className="no-print pointer-events-none">
      {/* Halo doré subtil */}
      <div
        className="absolute right-[12%] top-8 size-72 rounded-full blur-[110px]"
        style={{ background: "rgba(245, 158, 11, 0.18)" }}
      />
      {/* Sapins décoratifs discrets sur grand écran, hors du passage du texte et de la photo */}
      <div className="holiday-float absolute bottom-16 right-6 z-10 hidden opacity-90 xl:block">
        <ChristmasTreeSvg size="md" />
      </div>
      <div
        className="holiday-float absolute bottom-16 left-6 z-10 hidden opacity-90 xl:block"
        style={{ animationDelay: "0.7s" }}
      >
        <ChristmasTreeSvg size="md" />
      </div>
    </div>
  );
}

export function HolidayFooterGarland() {
  const active = useHolidaySeason();
  if (!active) return null;
  return <ChristmasGarland variant="top" />;
}

export function HolidayFooterTrees() {
  const active = useHolidaySeason();
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none hidden items-end justify-between gap-4 lg:flex"
    >
      <ChristmasTreeSvg size="sm" withGifts />
      <ChristmasTreeSvg size="sm" withGifts />
    </div>
  );
}
