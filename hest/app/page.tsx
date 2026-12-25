import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import Hero from "@/components/Hero";
import InstitutionalVideo from "@/components/InstitutionalVideo";
import NewsletterForm from "@/components/NewsletterForm";
import { HolidaySectionDivider } from "@/components/holiday/HolidayDecorations";
import DomainsRail from "@/components/home/DomainsRail";
import Marquee from "@/components/home/Marquee";
import PillarsSection from "@/components/home/PillarsSection";
import SectionHead from "@/components/home/SectionHead";
import CountUp from "@/components/motion/CountUp";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import { initialPublications } from "@/data/publications";
import { about, academicYear, stats } from "@/data/site";
import { valeurs } from "@/data/valeurs";
import { focusMetiers } from "@/data/visuels";

const marqueeItems = [
  "BTS",
  "Licence",
  "Master",
  "Sciences et Technologies",
  "Économie et Gestion",
  "Droit",
  "Communication",
];

const cities = ["Paris", "Lyon", "Toulouse", "Bordeaux", "Nantes", "Lille", "Nice", "Rennes"];

export default function Home() {
  const [featured, ...others] = initialPublications.slice(0, 3);

  return (
    <>
      <Hero
        kicker="École d'enseignement supérieur · Lomé, Togo"
        title="Nous faisons de votre réussite notre priorité"
        subtitle="Des diplômes reconnus en BTS, Licence et Master, des partenariats pour poursuivre vos études en France et des bourses pour la rentrée 2026-2027."
        imageSrc="/student/stud.jpeg"
        imageAlt="Étudiants et diplômés de la HEST réunis sur le campus"
        cta={{ href: "/inscription", label: "S'inscrire en ligne" }}
        secondaryCta={{ href: "/formations", label: "Explorer les formations" }}
      />

      <Marquee items={marqueeItems} />

      {/* L'établissement : grille asymétrique */}
      <section className="section">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="flex flex-col justify-between rounded-3xl bg-plum-mist p-8 sm:p-12 lg:col-span-7">
              <div>
                <p className="eyebrow mb-6">L&apos;établissement</p>
                <h2 className="display-lg">{about.title}</h2>
                <div className="mt-6 space-y-4 text-lg text-ink-soft">
                  {about.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {about.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white px-5 py-2.5 font-semibold text-plum-deep"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Parallax className="min-h-[22rem] rounded-3xl lg:col-span-5" amount={6}>
              <Image
                src="/student/souss.jpeg"
                alt="Diplômée de la HEST en toge officielle"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </Parallax>

            {stats.slice(0, 2).map((stat) => (
              <Reveal
                key={stat.label}
                className="on-dark aurora rounded-3xl p-8 text-white lg:col-span-3"
              >
                <p className="font-display text-7xl font-extrabold leading-none tracking-tight">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-4 text-white/80">{stat.label}</p>
              </Reveal>
            ))}

            <Reveal className="flex flex-col justify-between gap-6 rounded-3xl bg-plum p-8 text-white lg:col-span-6 sm:flex-row sm:items-center">
              <div className="on-dark">
                <p className="font-display text-3xl font-bold leading-tight">
                  Envie de nous rencontrer ?
                </p>
                <p className="mt-2 text-white/85">
                  Passez au campus ou échangez avec un conseiller.
                </p>
              </div>
              <CTAButton href="/contact" variant="accent" className="shrink-0">
                Nous contacter
              </CTAButton>
            </Reveal>
          </div>
        </div>
      </section>

      <HolidaySectionDivider />

      <DomainsRail />

      <PillarsSection />

      {/* Valeurs : typographie monumentale */}
      <section className="surface-mist section" aria-labelledby="valeurs-titre">
        <div className="wrap">
          <h2 id="valeurs-titre" className="eyebrow">
            Nos valeurs
          </h2>
          <Reveal as="ul" stagger={0.15} className="mt-10 divide-y divide-plum/15 border-y border-plum/15">
            {valeurs.map((v) => (
              <li
                key={v.title}
                className="group grid gap-4 py-8 transition-colors hover:bg-white/60 lg:grid-cols-12 lg:items-center lg:py-10"
              >
                <h3 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-plum-deep transition-colors duration-300 group-hover:text-plum lg:col-span-7">
                  {v.title}
                </h3>
                <p className="text-lg text-ink-soft lg:col-span-5">{v.description}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <HolidaySectionDivider withTrees />

      {/* Vie de campus */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Vie de campus"
            title="Une communauté exigeante et solidaire"
            intro="Tenue officielle, travail en équipe, outils numériques : à la HEST, on apprend à être professionnel dès le premier jour."
          />
          <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:grid-rows-2">
            <Parallax className="aspect-[4/3] rounded-3xl lg:col-span-7 lg:row-span-2 lg:h-full lg:min-h-[32rem]" amount={4}>
              <Image
                src="/campus-groupe.jpeg"
                alt="Trois étudiants de la HEST posant ensemble devant un tableau"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </Parallax>
            <Parallax className="aspect-[4/3] rounded-3xl lg:col-span-5 lg:aspect-[16/10] lg:min-h-[15rem]" amount={5}>
              <Image
                src="/campus-etudiant-sourire.jpg"
                alt="Étudiant souriant derrière son ordinateur portable"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_35%]"
              />
            </Parallax>
            <Parallax className="aspect-[4/3] rounded-3xl lg:col-span-5 lg:aspect-[16/10] lg:min-h-[15rem]" amount={5}>
              <Image
                src="/campus-etudiant.jpeg"
                alt="Étudiant de la HEST travaillant sur son ordinateur en salle informatique"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Métiers */}
      <section className="surface-mist section">
        <div className="wrap">
          <SectionHead
            eyebrow="Débouchés et carrières"
            title="Des métiers qui recrutent"
            intro="Informatique, électronique, droit, gestion… découvrez les carrières auxquelles préparent nos cursus."
            action={
              <CTAButton href="/fiche-metier" variant="outline">
                Consulter les fiches métiers
              </CTAButton>
            }
          />
          <Reveal
            as="ul"
            stagger={0.1}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          >
            {focusMetiers.map((m, i) => (
              <li key={m.title} className={i % 2 === 1 ? "lg:mt-12" : ""}>
                <Link href={m.href} className="group block">
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-3xl bg-plum-deep">
                    <Image
                      src={m.image}
                      alt={m.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-plum-night/85 via-transparent to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                      <span className="font-display text-2xl font-bold leading-tight">
                        {m.title}
                      </span>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-plum-deep transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="size-5" aria-hidden />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Mobilité France */}
      <section className="aurora on-dark section text-white">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal direction="fade">
              <p className="eyebrow mb-6">Partenariat FIGS Éducation</p>
            </Reveal>
            <SplitHeading
              text="Poursuivez vos études en France"
              highlight={["France"]}
              className="display-lg"
            />
            <Reveal delay={0.15} className="mt-6 max-w-xl text-lg text-white/80">
              <p>
                Validez vos crédits à Lomé puis rejoignez des écoles reconnues par l&apos;État
                français dans 13 métropoles universitaires, avec un accompagnement pour Campus
                France et le visa.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
              <CTAButton href="/bourses" variant="accent">
                Bourses et partenariats
              </CTAButton>
              <CTAButton href="/inscription" variant="ghost">
                Candidater
              </CTAButton>
            </Reveal>
          </div>

          <Reveal
            as="ul"
            stagger={0.06}
            className="flex flex-wrap content-start gap-3 lg:col-span-6"
          >
            {cities.map((city) => (
              <li
                key={city}
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 font-display text-xl font-semibold backdrop-blur-sm"
              >
                {city}
              </li>
            ))}
            <li className="rounded-full bg-lilac px-6 py-3.5 font-display text-xl font-bold text-plum-deep">
              + 5 autres villes
            </li>
          </Reveal>
        </div>
      </section>

      <HolidaySectionDivider withTrees />

      {/* Rentrée */}
      <section className="section">
        <div className="wrap">
          <Reveal className="on-dark relative overflow-hidden rounded-[2rem] bg-plum p-8 text-white sm:p-14 lg:p-20">
            <div
              className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-white/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-6">{academicYear.label}</p>
                <h2 className="display-lg">Rentrée 2026-2027</h2>
                <p className="mt-5 max-w-xl text-lg text-white/85">{academicYear.note}</p>
                <div className="mt-9">
                  <CTAButton href="/inscription" variant="accent">
                    Candidater en ligne
                  </CTAButton>
                </div>
              </div>
              <ul className="divide-y divide-white/20 border-y border-white/20 lg:col-span-5">
                {academicYear.entries.map((entry) => (
                  <li
                    key={entry.cycle}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5"
                  >
                    <span className="font-display text-xl font-bold">{entry.cycle}</span>
                    <span className="font-semibold text-lilac">{entry.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vidéo */}
      <section className="surface-mist section">
        <div className="wrap">
          <SectionHead eyebrow="La HEST en images" title="Découvrir la HEST en vidéo" />
          <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-plum-deep shadow-[0_40px_80px_-40px_rgba(29,10,46,0.6)]">
            <InstitutionalVideo
              className="aspect-video w-full object-cover"
              poster="/Hero.jpg"
              controls
            />
          </Reveal>
        </div>
      </section>

      {/* Actualités */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Actualités"
            title="À la une de la HEST"
            action={
              <Link href="/publications" className="link-arrow">
                Toutes les publications
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
            <Reveal as="article" className="lg:col-span-7">
              <Link href="/publications" className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-3xl bg-plum-deep">
                  <Image
                    src={featured.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </span>
                <span className="eyebrow mt-7">{featured.category}</span>
                <h3 className="display-md mt-4 transition-colors group-hover:text-plum">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-2xl text-ink-soft">{featured.excerpt}</p>
                <span className="mt-3 block text-sm text-ink-soft">
                  {featured.date} · {featured.readTime} de lecture
                </span>
              </Link>
            </Reveal>

            <Reveal as="div" stagger={0.12} className="flex flex-col gap-5 lg:col-span-5">
              {others.map((post) => (
                <article key={post.id}>
                  <Link
                    href="/publications"
                    className="group block rounded-3xl border border-line p-7 transition-all duration-300 hover:border-plum/40 hover:shadow-[0_24px_50px_-28px_rgba(29,10,46,0.45)]"
                  >
                    <span className="text-sm font-bold text-plum">{post.category}</span>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-snug transition-colors group-hover:text-plum">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] text-ink-soft">{post.excerpt}</p>
                    <span className="mt-3 block text-sm text-ink-soft">
                      {post.date} · {post.readTime} de lecture
                    </span>
                  </Link>
                </article>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="pb-20 lg:pb-28">
        <div className="wrap">
          <div className="on-dark aurora flex flex-col gap-10 rounded-[2rem] p-8 text-white sm:p-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow mb-5">Restez informé</p>
              <h2 className="display-md">Bourses, dates de rentrée, portes ouvertes</h2>
              <p className="mt-3 text-white/80">Un e-mail suffit pour ne rien manquer.</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
