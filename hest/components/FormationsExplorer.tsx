"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import FormationAccordion from "@/components/FormationAccordion";
import { gsap, useMotion } from "@/components/motion/useMotion";
import { cycles, domains, type CycleId, type Mention } from "@/data/formations";
import { contact } from "@/data/site";
import { domainVisuals } from "@/data/visuels";

export default function FormationsExplorer() {
  const searchParams = useSearchParams();
  const [cycle, setCycle] = useState<CycleId>("licence");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const list = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return domains.flatMap((domain) => {
      const mentions = domain.cycles[cycle];
      if (!mentions) return [];
      if (!q) return [{ domain, mentions }];
      const domainHit = domain.name.toLowerCase().includes(q);
      const next = mentions
        .map((mention): Mention | null => {
          if (domainHit || mention.name.toLowerCase().includes(q)) return mention;
          const specialties = mention.specialties.filter((item) => item.toLowerCase().includes(q));
          return specialties.length ? { ...mention, specialties } : null;
        })
        .filter((item): item is Mention => item !== null);
      return next.length ? [{ domain, mentions: next }] : [];
    });
  }, [cycle, query]);

  const totalSpecialties = useMemo(
    () =>
      filtered.reduce(
        (acc, curr) => acc + curr.mentions.reduce((sub, m) => sub + m.specialties.length, 0),
        0
      ),
    [filtered]
  );

  // Changement de cycle : les domaines réapparaissent en cascade.
  useMotion(
    list,
    () => {
      if (!list.current) return;
      gsap.from(list.current.querySelectorAll("[data-domain]"), {
        autoAlpha: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    [cycle]
  );

  const currentCycle = cycles.find((c) => c.id === cycle);

  return (
    <div>
      {/* Barre d'outils collante */}
      <div className="sticky top-[4.5rem] z-30 -mx-1 border-b border-line bg-white/95 px-1 py-4 backdrop-blur lg:top-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Choisir un cycle d'études">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
              Cycle d&apos;études
            </p>
            <div className="flex flex-wrap gap-2">
              {cycles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={cycle === item.id}
                  onClick={() => setCycle(item.id)}
                  className={`rounded-md border px-5 py-2.5 font-semibold transition-colors ${
                    cycle === item.id
                      ? "border-plum bg-plum text-white"
                      : "border-line bg-white text-ink hover:border-plum hover:text-plum"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full lg:max-w-sm">
            <label htmlFor="formation-search" className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
              Rechercher
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft" aria-hidden />
              <input
                id="formation-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Réseaux, finance, génie civil…"
                className="h-12 w-full rounded-md border border-ink-soft/40 bg-white pl-12 pr-4 text-ink placeholder:text-ink-soft/70 focus:border-plum focus:outline-none"
              />
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-soft" role="status" aria-live="polite">
          {filtered.length} domaine{filtered.length > 1 ? "s" : ""} · {totalSpecialties} spécialité
          {totalSpecialties > 1 ? "s" : ""} en {currentCycle?.label}
          {query ? (
            <button type="button" onClick={() => setQuery("")} className="ml-3 font-bold text-plum underline">
              Effacer la recherche
            </button>
          ) : null}
        </p>
      </div>

      <div ref={list} className="mt-12 space-y-20">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-ink-soft/40 p-12 text-center">
            <p className="text-ink-soft">
              Aucune formation ne correspond à votre recherche pour ce cycle.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCycle("licence");
              }}
              className="btn-hest btn-outline mt-5"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          filtered.map(({ domain, mentions }, i) => {
            const visual = domainVisuals[domain.id];
            return (
              <section
                key={domain.id}
                id={domain.id}
                data-domain
                aria-labelledby={`h-${domain.id}`}
                className="scroll-mt-48 grid gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-56">
                    {visual ? (
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-plum-deep">
                        <Image
                          src={visual.image}
                          alt={visual.alt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                    <p className="eyebrow mt-6">Domaine {String(i + 1).padStart(2, "0")}</p>
                    <h2 id={`h-${domain.id}`} className="display-md mt-3">
                      {domain.name}
                    </h2>
                    {domain.intro ? <p className="mt-4 text-ink-soft">{domain.intro}</p> : null}
                    {domain.admission[cycle] ? (
                      <p className="mt-5 border-l-2 border-orchid bg-plum-mist px-4 py-3 text-[0.95rem]">
                        <strong className="text-plum-deep">Admission ({currentCycle?.short}) :</strong>{" "}
                        {domain.admission[cycle]}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Mentions et spécialités
                  </h3>
                  <FormationAccordion mentions={mentions} />
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[0.95rem]">
                    <a
                      className="font-semibold text-plum underline-offset-4 hover:underline"
                      href={`mailto:${contact.emails.admission}?subject=${encodeURIComponent(
                        `Renseignement formation ${domain.name}`
                      )}`}
                    >
                      Questions ? Contacter la commission d&apos;admission
                    </a>
                    <Link href="/inscription" className="link-arrow">
                      Postuler
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
