"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SplitHeading from "./motion/SplitHeading";
import { gsap, useMotion } from "./motion/useMotion";

type Props = {
  title: string;
  breadcrumb: string;
  subtitle?: string;
  kicker?: string;
};

/** Photo associée à chaque rubrique (clé : dernier élément du fil d'Ariane). */
const photos: Record<string, { src: string; alt: string; position?: string }> = {
  Formations: { src: "/student/im4.jpeg", alt: "Étudiant de la HEST sur poste informatique", position: "50% 30%" },
  "Fiches Métiers": { src: "/student/im3.jpeg", alt: "Étudiante de la HEST sur ordinateur", position: "50% 25%" },
  Bourses: {
    src: "/student/souss.jpeg",
    alt: "Diplômée de la HEST présentant son mémoire de soutenance",
    position: "50% 25%",
  },
  Inscription: {
    src: "/campus-groupe.jpeg",
    alt: "Étudiants de la HEST en tenue officielle",
    position: "50% 30%",
  },
  Publications: { src: "/student/im1.jpeg", alt: "Étudiante à la bibliothèque de la HEST", position: "50% 25%" },
  Contact: {
    src: "/campus-etudiant-sourire.jpg",
    alt: "Étudiant souriant derrière son ordinateur",
    position: "50% 35%",
  },
};

export default function PageHero({ title, breadcrumb, subtitle, kicker }: Props) {
  const root = useRef<HTMLElement>(null);
  const parts = breadcrumb.split("/").map((p) => p.trim());
  const photo = photos[parts[parts.length - 1]];

  useMotion(root, () => {
    gsap.fromTo(
      "[data-ph-fade]",
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
    gsap.fromTo(
      "[data-ph-photo]",
      { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
      { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.3, ease: "power4.inOut", delay: 0.2 }
    );
  });

  return (
    <section ref={root} className="aurora on-dark relative overflow-hidden text-white">
      <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className={photo ? "lg:col-span-7" : "lg:col-span-12"}>
          <nav aria-label="Fil d'Ariane" data-ph-fade className="hero-anim">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white">
                  Accueil
                </Link>
              </li>
              {parts.slice(1).map((part, i) => (
                <li key={part} className="flex items-center gap-2">
                  <ChevronRight className="size-3.5 text-white/50" aria-hidden />
                  <span
                    aria-current={i === parts.length - 2 ? "page" : undefined}
                    className="font-semibold text-white"
                  >
                    {part}
                  </span>
                </li>
              ))}
            </ol>
          </nav>

          {kicker ? (
            <p data-ph-fade className="eyebrow hero-anim mt-8">
              {kicker}
            </p>
          ) : null}

          <SplitHeading
            as="h1"
            trigger="load"
            delay={0.2}
            text={title}
            className={`display-xl hero-anim max-w-4xl !text-[clamp(2.6rem,6vw,5rem)] ${
              kicker ? "mt-5" : "mt-8"
            }`}
          />

          {subtitle ? (
            <p data-ph-fade className="lead hero-anim mt-6 max-w-xl !text-white/80">
              {subtitle}
            </p>
          ) : null}
        </div>

        {photo ? (
          <div className="lg:col-span-5">
            <div
              data-ph-photo
              className="hero-anim relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-white/20 lg:aspect-[5/4]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
