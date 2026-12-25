"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Phone, Search, X } from "lucide-react";
import { contact, nav, site } from "@/data/site";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { gsap } from "@/components/motion/useMotion";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && panelRef.current) {
      gsap.from(panelRef.current.querySelectorAll("[data-menu-item]"), {
        y: 28,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.out",
      });
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/formations?q=${encodeURIComponent(q)}` : "/formations");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`relative mx-auto flex h-[4.25rem] max-w-[82rem] items-center justify-between gap-4 rounded-full border bg-white/90 pl-4 pr-2.5 backdrop-blur-xl transition-all duration-500 lg:h-[4.75rem] lg:pl-6 ${
          scrolled
            ? "border-line shadow-[0_18px_40px_-20px_rgba(29,10,46,0.45)]"
            : "border-transparent shadow-[0_4px_20px_-12px_rgba(29,10,46,0.2)]"
        }`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="HEST — retour à l'accueil"
        >
          <Image
            src={site.logo}
            alt=""
            width={140}
            height={44}
            className="h-10 w-auto object-contain lg:h-11"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigation principale">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className="nav-link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/formations"
            prefetch={true}
            aria-label="Rechercher une formation"
            className="grid size-11 place-items-center rounded-full text-plum-deep hover:bg-plum-mist"
          >
            <Search className="size-5" aria-hidden />
          </Link>
          <Link href="/inscription" prefetch={true} className="btn-hest btn-solid !min-h-12 !py-2.5">
            S&apos;inscrire
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-12 place-items-center rounded-full bg-plum text-white lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        </button>

        <ScrollProgress />
      </div>

      {open ? (
        <div
          id="menu-mobile"
          ref={panelRef}
          className="aurora on-dark fixed inset-x-3 bottom-3 top-[5.75rem] z-40 overflow-y-auto rounded-3xl text-white lg:hidden"
        >
          <div className="flex min-h-full flex-col p-6">
            <nav aria-label="Navigation mobile" className="flex flex-col">
              {nav.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  data-menu-item
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline gap-4 border-b border-white/15 py-4 font-display text-3xl font-bold aria-[current=page]:text-lilac"
                >
                  <span className="font-sans text-xs font-semibold tabular-nums text-white/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <form onSubmit={onSearch} data-menu-item className="mt-7 flex gap-2" role="search">
              <label htmlFor="menu-search" className="sr-only">
                Rechercher une formation
              </label>
              <input
                id="menu-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une formation…"
                className="h-12 flex-1 rounded-full border border-white/30 bg-white/10 px-5 text-white placeholder:text-white/70"
              />
              <button
                type="submit"
                className="grid size-12 place-items-center rounded-full bg-white text-plum-deep"
                aria-label="Lancer la recherche"
              >
                <Search className="size-5" aria-hidden />
              </button>
            </form>

            <div className="mt-auto flex flex-col gap-3 pt-8" data-menu-item>
              <Link
                href="/inscription"
                className="btn-hest btn-light"
                onClick={() => setOpen(false)}
              >
                S&apos;inscrire — rentrée 2026-2027
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a href={`tel:${contact.phones[0].tel}`} className="btn-hest btn-outline-light">
                <Phone className="size-4" aria-hidden />
                {contact.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
