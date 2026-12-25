import ChristmasTreeSvg from "./ChristmasTreeSvg";

type Props = {
  variant?: "top" | "divider";
  withTrees?: boolean;
  className?: string;
};

const bulbColors = [
  "#fde047", // or
  "#e0c6ef", // lilas HEST
  "#34d399", // émeraude
  "#f59e0b", // ambre doré
  "#9a3aae", // orchidée HEST
];

/**
 * Guirlande lumineuse de Noël.
 * - `variant="top"` : fine guirlande décorative sous le TopBar / en haut d'écran.
 * - `variant="divider"` : séparateur festif entre les sections avec option mini-sapins.
 */
export default function ChristmasGarland({
  variant = "divider",
  withTrees = false,
  className = "",
}: Props) {
  const bulbs = variant === "top" ? 24 : 15;

  if (variant === "top") {
    return (
      <div
        aria-hidden="true"
        className={`no-print pointer-events-none relative w-full overflow-hidden border-b border-amber-300/25 bg-plum-night/95 py-1.5 ${className}`}
      >
        <div className="mx-auto flex max-w-[82rem] items-center justify-between px-4">
          {Array.from({ length: bulbs }).map((_, i) => (
            <span
              key={i}
              className="holiday-bulb inline-block size-2 rounded-full"
              style={{
                backgroundColor: bulbColors[i % bulbColors.length],
                boxShadow: `0 0 8px ${bulbColors[i % bulbColors.length]}`,
                animationDelay: `${(i * 0.22) % 1.8}s`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none relative mx-auto flex max-w-[82rem] items-center justify-center gap-4 px-5 py-4 ${className}`}
    >
      {withTrees ? <ChristmasTreeSvg size="sm" withGifts={false} className="shrink-0" /> : null}
      <div className="relative flex flex-1 items-center justify-between">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-amber-400/55 to-transparent" />
        {Array.from({ length: bulbs }).map((_, i) => (
          <span
            key={i}
            className="holiday-bulb relative z-10 inline-block size-2.5 rounded-full"
            style={{
              backgroundColor: bulbColors[i % bulbColors.length],
              boxShadow: `0 0 10px ${bulbColors[i % bulbColors.length]}`,
              animationDelay: `${(i * 0.28) % 2}s`,
            }}
          />
        ))}
      </div>
      {withTrees ? <ChristmasTreeSvg size="sm" withGifts={false} className="shrink-0" /> : null}
    </div>
  );
}
