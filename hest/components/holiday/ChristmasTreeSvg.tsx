import { useId } from "react";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
  withGifts?: boolean;
};

const sizeMap = {
  sm: "w-14 h-20",
  md: "w-28 h-36",
  lg: "w-44 h-56 sm:w-52 sm:h-64",
};

/**
 * Sapin de Noël SVG moderne aux couleurs HEST (prune, lilas) + émeraude et or.
 * Utilise `useId()` pour garantir l'unicité des dégradés SVG sur la page.
 */
export default function ChristmasTreeSvg({
  className = "",
  size = "md",
  withGifts = true,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const gTree = `tree-${uid}`;
  const gGold = `gold-${uid}`;
  const gStar = `star-${uid}`;

  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${sizeMap[size]} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gTree} x1="100" y1="30" x2="100" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="55%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id={gGold} x1="50" y1="60" x2="150" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <radialGradient id={gStar} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>

      {/* Halo subtil au pied */}
      <ellipse cx="100" cy="242" rx="68" ry="10" fill="rgba(245, 197, 66, 0.16)" />

      {/* Tronc */}
      <rect x="88" y="206" width="24" height="32" rx="4" fill="#5c3a21" />

      {/* Étages du sapin */}
      <path d="M100 94 L168 210 L32 210 Z" fill={`url(#${gTree})`} />
      <path d="M100 62 L152 154 L48 154 Z" fill={`url(#${gTree})`} />
      <path d="M100 34 L136 104 L64 104 Z" fill={`url(#${gTree})`} />

      {/* Touches de neige sur les branches */}
      <path
        d="M66 104 Q82 110 100 102 Q118 110 134 104 Q126 98 118 100 Q100 92 82 100 Q74 98 66 104 Z"
        fill="rgba(255,255,255,0.88)"
      />
      <path
        d="M50 154 Q75 162 100 152 Q125 162 150 154 Q140 147 128 150 Q100 140 72 150 Q60 147 50 154 Z"
        fill="rgba(255,255,255,0.85)"
      />
      <path
        d="M34 210 Q66 218 100 208 Q134 218 166 210 Q154 202 140 205 Q100 194 60 205 Q46 202 34 210 Z"
        fill="rgba(255,255,255,0.82)"
      />

      {/* Guirlandes dorées */}
      <path
        d="M74 92 Q100 112 128 96"
        stroke={`url(#${gGold})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        className="holiday-twinkle"
      />
      <path
        d="M58 140 Q100 166 144 142"
        stroke={`url(#${gGold})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        className="holiday-twinkle"
        style={{ animationDelay: "0.6s" }}
      />
      <path
        d="M42 192 Q100 222 158 194"
        stroke={`url(#${gGold})`}
        strokeWidth="4"
        strokeLinecap="round"
        className="holiday-twinkle"
        style={{ animationDelay: "1.1s" }}
      />

      {/* Boules lumineuses (charte HEST + or + émeraude) */}
      <circle cx="88" cy="86" r="5" fill="#fde047" className="holiday-bulb" />
      <circle cx="114" cy="92" r="4.5" fill="#e0c6ef" className="holiday-bulb" style={{ animationDelay: "0.4s" }} />
      <circle cx="72" cy="134" r="5.5" fill="#9a3aae" className="holiday-bulb" style={{ animationDelay: "0.8s" }} />
      <circle cx="102" cy="126" r="5" fill="#fde047" className="holiday-bulb" style={{ animationDelay: "0.2s" }} />
      <circle cx="128" cy="138" r="5.5" fill="#34d399" className="holiday-bulb" style={{ animationDelay: "1s" }} />
      <circle cx="58" cy="186" r="6" fill="#fde047" className="holiday-bulb" style={{ animationDelay: "0.5s" }} />
      <circle cx="90" cy="176" r="5.5" fill="#e0c6ef" className="holiday-bulb" style={{ animationDelay: "1.2s" }} />
      <circle cx="122" cy="182" r="6" fill="#7b2a87" className="holiday-bulb" style={{ animationDelay: "0.3s" }} />
      <circle cx="144" cy="190" r="5" fill="#fde047" className="holiday-bulb" style={{ animationDelay: "0.9s" }} />

      {/* Paillettes scintillantes */}
      <circle cx="100" cy="70" r="2" fill="#ffffff" className="holiday-sparkle" />
      <circle cx="84" cy="116" r="1.8" fill="#fef08a" className="holiday-sparkle" style={{ animationDelay: "0.7s" }} />
      <circle cx="116" cy="160" r="2" fill="#ffffff" className="holiday-sparkle" style={{ animationDelay: "1.3s" }} />
      <circle cx="74" cy="196" r="1.8" fill="#fef08a" className="holiday-sparkle" style={{ animationDelay: "0.4s" }} />

      {/* Étoile au sommet */}
      <path
        d="M100 10 L105.5 22 L118 23.5 L108.5 32 L111 44.5 L100 38 L89 44.5 L91.5 32 L82 23.5 L94.5 22 Z"
        fill={`url(#${gStar})`}
        className="holiday-twinkle"
      />

      {/* Cadeaux au pied du sapin */}
      {withGifts ? (
        <g>
          {/* Cadeau gauche (violet HEST + ruban doré) */}
          <rect x="44" y="216" width="28" height="24" rx="4" fill="#7b2a87" />
          <rect x="55.5" y="216" width="5" height="24" fill="#fde047" />
          <rect x="44" y="225.5" width="28" height="5" fill="#fde047" />

          {/* Cadeau droit (doré + ruban émeraude) */}
          <rect x="128" y="220" width="26" height="20" rx="4" fill="#f59e0b" />
          <rect x="138.5" y="220" width="5" height="20" fill="#059669" />
          <rect x="128" y="227.5" width="26" height="5" fill="#059669" />
        </g>
      ) : null}
    </svg>
  );
}
