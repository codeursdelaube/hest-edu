"use client";

import { useRef } from "react";
import Image from "next/image";
import CTAButton from "./CTAButton";
import { HolidayHeroDecor } from "./holiday/HolidayDecorations";
import SplitHeading from "./motion/SplitHeading";
import { gsap, useMotion } from "./motion/useMotion";

type Props = {
  kicker: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  cta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
};

const facts = [
  { value: "3", label: "cycles : BTS, Licence, Master" },
  { value: "13", label: "campus partenaires en France" },
  { value: "50 %", label: "de bourse pour les premiers inscrits" },
];

export default function Hero({
  kicker,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  cta,
  secondaryCta,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .fromTo("[data-hero-kicker]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.1)
      .fromTo(
        "[data-hero-fade]",
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.12 },
        0.8
      )
      .fromTo(
        stage.current,
        { autoAlpha: 0, y: 70 },
        { autoAlpha: 1, y: 0, duration: 1.3, ease: "power4.out" },
        0.9
      )
      .fromTo(
        "[data-hero-fact]",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 },
        1.5
      );

    // La photo s'ouvre : le cadre arrondi s'élargit jusqu'aux bords de l'écran.
    gsap.fromTo(
      stage.current,
      { clipPath: "inset(0% 5% 0% 5% round 2.5rem)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0rem)",
        ease: "none",
        scrollTrigger: {
          trigger: stage.current,
          start: "top 80%",
          end: "top 5%",
          scrub: true,
        },
      }
    );
    gsap.fromTo(
      photo.current,
      { scale: 1.12 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: stage.current, start: "top 80%", end: "bottom 30%", scrub: true },
      }
    );
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-plum-mist">
      <div
        className="pointer-events-none absolute -right-48 -top-48 size-[46rem] rounded-full bg-plum/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-40 size-[28rem] rounded-full bg-navy/10 blur-[120px]"
        aria-hidden="true"
      />
      <HolidayHeroDecor />

      <div className="wrap relative pb-14 pt-14 lg:pb-20 lg:pt-24">
        <p data-hero-kicker className="eyebrow hero-anim">
          {kicker}
        </p>

        <SplitHeading
          as="h1"
          trigger="load"
          delay={0.25}
          text={title}
          highlight={["réussite", "priorité"]}
          className="display-xl hero-anim mt-7 max-w-[17ch] text-plum-deep"
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p data-hero-fade className="lead hero-anim lg:col-span-6">
            {subtitle}
          </p>
          <div data-hero-fade className="hero-anim flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <CTAButton href={cta.href}>{cta.label}</CTAButton>
            <CTAButton href={secondaryCta.href} variant="outline">
              {secondaryCta.label}
            </CTAButton>
          </div>
        </div>
      </div>

      {/* Photo + chiffres clés */}
      <div className="relative">
        <div
          ref={stage}
          className="hero-anim relative mx-auto aspect-[4/3] w-full overflow-hidden bg-plum-deep sm:aspect-[16/9] lg:max-h-[46rem]"
        >
          <div ref={photo} className="absolute inset-0">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-plum-night/70 via-transparent to-transparent" />

          <dl className="absolute inset-x-0 bottom-0 hidden gap-3 p-5 sm:grid sm:grid-cols-3 lg:p-8">
            {facts.map((f) => (
              <div
                key={f.label}
                data-hero-fact
                className="hero-anim rounded-2xl border border-white/30 bg-white/80 p-5 backdrop-blur-xl"
              >
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl font-extrabold leading-none tracking-tight text-plum">
                  {f.value}
                </dd>
                <p className="mt-2 text-[0.95rem] font-semibold text-plum-deep" aria-hidden="true">
                  {f.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <ul className="wrap grid gap-3 py-8 sm:hidden">
          {facts.map((f) => (
            <li
              key={f.label}
              className="grid grid-cols-[5rem_1fr] items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_10px_30px_-20px_rgba(29,10,46,0.5)]"
            >
              <span className="whitespace-nowrap font-display text-4xl font-extrabold leading-none tracking-tight text-plum">
                {f.value}
              </span>
              <span className="font-semibold leading-snug text-plum-deep">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
