"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { domains } from "@/data/formations";
import { domainVisuals } from "@/data/visuels";
import SectionHead from "./SectionHead";
import CTAButton from "@/components/CTAButton";
import { gsap, useMotion } from "@/components/motion/useMotion";

/**
 * Défilement horizontal des six domaines.
 * Écrans larges + mouvement autorisé : la section est épinglée et le rail défile avec la molette.
 * Sinon : simple rail horizontal à faire glisser (tactile, clavier, mouvement réduit).
 */
export default function DomainsRail() {
  const wrapper = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useMotion(wrapper, ({ desktop }) => {
    if (!desktop || !viewport.current || !track.current || !root.current) return;
    const vp = viewport.current;
    const tr = track.current;
    vp.style.overflowX = "clip";

    const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);
    gsap.to(tr, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      },
    });

    return () => {
      vp.style.overflowX = "";
      if (bar.current) bar.current.style.transform = "";
    };
  });

  return (
    <div ref={wrapper}>
      <section
        ref={root}
        className="aurora on-dark relative flex flex-col justify-center overflow-hidden py-20 text-white lg:min-h-screen lg:py-0"
      >
      <div className="wrap w-full lg:pt-10">
        <SectionHead
          dark
          eyebrow="Offre de formation"
          title="Quatre grands domaines, trois cycles"
          intro="Faites défiler pour parcourir nos domaines : chacun regroupe des mentions et des spécialités, du BTS au Master."
          action={
            <CTAButton href="/formations" variant="accent">
              Toutes les formations
            </CTAButton>
          }
        />
      </div>

      <div
        ref={viewport}
        className="no-scrollbar mt-12 w-full snap-x snap-mandatory overflow-x-auto pb-4 lg:mt-14 lg:snap-none lg:overflow-x-clip lg:pb-0"
      >
        <ul
          ref={track}
          className="flex w-max gap-5 pl-5 pr-5 md:pl-10 md:pr-10 lg:gap-6 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))] lg:pr-10"
        >
          {domains.map((domain, i) => {
            const visual = domainVisuals[domain.id];
            return (
              <li key={domain.id} className="snap-center">
                <Link
                  href={`/formations#${domain.id}`}
                  className="group relative block h-[26rem] w-[78vw] overflow-hidden rounded-3xl bg-plum-deep sm:w-[24rem] lg:h-[30rem] lg:w-[26rem]"
                >
                  {visual ? (
                    <Image
                      src={visual.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 26rem, 78vw"
                      className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                  ) : null}
                  <span className="absolute inset-0 bg-gradient-to-t from-plum-night via-plum-night/40 to-transparent" />
                  <span className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 text-sm font-bold tabular-nums text-plum-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <span>
                      <span className="block font-display text-3xl font-bold leading-[1.05]">
                        {domain.name}
                      </span>
                      {visual ? (
                        <span className="mt-2 block text-[0.95rem] text-white/80">
                          {visual.teaser}
                        </span>
                      ) : null}
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-plum-deep transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="wrap mt-10 hidden w-full lg:block" aria-hidden="true">
        <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/20">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-lilac" />
        </div>
      </div>
    </section>
    </div>
  );
}
