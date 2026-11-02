import type { ReactNode } from "react";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  highlight?: string[];
};

/** En-tête de section : pastille, titre animé, introduction, action alignée à droite. */
export default function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  dark,
  as = "h2",
  highlight,
}: Props) {
  return (
    <div
      className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${
        dark ? "on-dark" : ""
      }`}
    >
      <div className="max-w-3xl">
        <Reveal direction="fade">
          <p className="eyebrow mb-6">{eyebrow}</p>
        </Reveal>
        <SplitHeading as={as} text={title} highlight={highlight} className="display-lg" />
        {intro ? (
          <Reveal delay={0.15} className={`lead mt-6 max-w-2xl ${dark ? "!text-white/80" : ""}`}>
            {intro}
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal delay={0.2}>{action}</Reveal> : null}
    </div>
  );
}
