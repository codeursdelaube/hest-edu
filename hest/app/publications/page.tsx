"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Search, X } from "lucide-react";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/home/SectionHead";
import { gsap, useMotion } from "@/components/motion/useMotion";
import { initialPublications, Publication } from "@/data/publications";

const categories = [
  "Toutes",
  "Bourses & Concours",
  "Vie Académique",
  "Partenariats",
  "Recherche & Innovation",
] as const;

export default function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Toutes");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<Publication | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLUListElement>(null);

  const q = searchQuery.toLowerCase();
  const filtered = initialPublications.filter((pub) => {
    const matchesCategory = selectedCategory === "Toutes" || pub.category === selectedCategory;
    const matchesSearch =
      pub.title.toLowerCase().includes(q) ||
      pub.excerpt.toLowerCase().includes(q) ||
      pub.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  // Les cartes réapparaissent en cascade à chaque changement de filtre.
  useMotion(
    grid,
    () => {
      if (!grid.current) return;
      gsap.from(grid.current.children, {
        autoAlpha: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    [selectedCategory, searchQuery]
  );

  useEffect(() => {
    if (!activeArticle) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveArticle(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [activeArticle]);

  return (
    <>
      <PageHero
        title="Publications et actualités"
        breadcrumb="Accueil / Publications"
        subtitle="La vie académique, les appels à candidature et les innovations de la HEST."
      />

      {activeArticle ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-plum-night/90 p-4"
          onClick={() => setActiveArticle(null)}
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-title"
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-6 shadow-2xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-md bg-plum-mist text-plum-deep hover:bg-line"
              aria-label="Fermer l'article"
            >
              <X className="size-5" aria-hidden />
            </button>

            <p className="eyebrow">{activeArticle.category}</p>
            <h2 id="article-title" className="display-md mt-4 pr-12">
              {activeArticle.title}
            </h2>
            <p className="mt-4 border-b border-line pb-5 text-sm text-ink-soft">
              {activeArticle.date} · {activeArticle.readTime} de lecture · {activeArticle.author}
            </p>

            <div className="relative mt-6 aspect-video overflow-hidden rounded-md">
              <Image src={activeArticle.image} alt="" fill sizes="48rem" className="object-cover" />
            </div>

            <div className="mt-6 space-y-4 text-lg">
              <p className="font-semibold text-plum-deep">{activeArticle.excerpt}</p>
              <p className="text-ink-soft">{activeArticle.content}</p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-5">
              {activeArticle.tags.map((tag) => (
                <li key={tag} className="rounded bg-plum-mist px-3 py-1 text-sm text-ink-soft">
                  #{tag}
                </li>
              ))}
            </ul>
          </article>
        </div>
      ) : null}

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Actualités HEST"
            title="Publications officielles"
            action={
              <div role="search" className="relative w-full md:w-80">
                <label htmlFor="pub-search" className="sr-only">
                  Rechercher un article
                </label>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft"
                  aria-hidden
                />
                <input
                  id="pub-search"
                  type="search"
                  placeholder="Rechercher un article…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 w-full rounded-md border border-ink-soft/40 bg-white pl-12 pr-4 text-ink placeholder:text-ink-soft/70 focus:border-plum focus:outline-none"
                />
              </div>
            }
          />

          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="mt-10 flex flex-wrap gap-2 border-b border-line pb-6"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md border px-4 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "border-plum bg-plum text-white"
                    : "border-line bg-white text-ink hover:border-plum hover:text-plum"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {filtered.length} publication{filtered.length > 1 ? "s" : ""} affichée
            {filtered.length > 1 ? "s" : ""}
          </p>

          <ul ref={grid} className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pub) => (
              <li key={pub.id}>
                <button
                  type="button"
                  onClick={() => setActiveArticle(pub)}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-plum-deep">
                    <Image
                      src={pub.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </span>
                  <span className="mt-5 block text-xs font-bold uppercase tracking-[0.14em] text-orchid">
                    {pub.category}
                  </span>
                  <span className="mt-2 block font-serif text-2xl leading-snug transition-colors group-hover:text-plum">
                    {pub.title}
                  </span>
                  <span className="mt-3 line-clamp-3 block text-[0.95rem] text-ink-soft">
                    {pub.excerpt}
                  </span>
                  <span className="mt-4 flex items-center justify-between text-sm text-ink-soft">
                    <span>
                      {pub.date} · {pub.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-plum">
                      Lire <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {filtered.length === 0 ? (
            <div className="mt-12 rounded-lg border border-dashed border-ink-soft/40 p-12 text-center">
              <p className="text-ink-soft">Aucune publication ne correspond à votre recherche.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Toutes");
                  setSearchQuery("");
                }}
                className="btn-hest btn-outline mt-5"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : null}

          <div className="mt-20 flex flex-col gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-ink-soft">
              Une actualité à partager ou une question sur nos publications ?
            </p>
            <CTAButton href="/contact" variant="outline">
              Contacter la rédaction
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
