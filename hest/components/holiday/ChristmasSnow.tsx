"use client";

type Props = {
  enabled?: boolean;
};

const flakes = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 4) % 100}%`,
  size: 4 + (i % 4) * 2,
  duration: `${9 + (i % 6) * 2.2}s`,
  delay: `${-((i * 1.3) % 10)}s`,
  isGold: i % 5 === 0,
}));

/**
 * Légère neige et paillettes dorées en arrière-plan (`pointer-events-none`).
 * Nombre modéré de particules animées uniquement via `transform` et `opacity` pour le GPU.
 */
export default function ChristmasSnow({ enabled = true }: Props) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print holiday-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`holiday-snowflake absolute -top-6 rounded-full ${
            flake.isGold
              ? "bg-amber-300/75 shadow-[0_0_8px_rgba(253,224,71,0.8)]"
              : "bg-white/75 shadow-[0_0_6px_rgba(224,198,239,0.6)]"
          }`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
