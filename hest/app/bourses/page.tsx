import type { Metadata } from "next";
import { Download, MapPin } from "lucide-react";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/home/SectionHead";
import Reveal from "@/components/motion/Reveal";
import { bourses } from "@/data/bourses";

export const metadata: Metadata = {
  title: "Bourses & Études en France",
  description:
    "Conventions de bourses d'études HEST, partenariats internationaux avec FIGS Éducation en France et réductions de scolarité pour la rentrée 2026-2027.",
};

export default function BoursesPage() {
  return (
    <>
      <PageHero
        title={bourses.title}
        breadcrumb="Accueil / Bourses"
        subtitle="Découvrez nos formules de bourses d'études pour la rentrée 2026-2027 et les passerelles de mobilité vers la France."
        kicker="Opportunités d'excellence"
      />

      {/* Bourses HEST */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Rentrée 2026-2027"
            title={bourses.localScholarshipsTitle}
            intro={bourses.localScholarshipsIntro}
          />

          <Reveal
            as="ul"
            stagger={0.1}
            className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          >
            {bourses.localScholarships.map((item) => (
              <li
                key={item.badge}
                className={`flex flex-col rounded-lg border p-7 ${
                  item.highlight
                    ? "on-dark border-plum bg-plum text-white"
                    : "card-line"
                }`}
              >
                <span
                  className={`text-xs font-bold uppercase tracking-[0.14em] ${
                    item.highlight ? "text-lilac" : "text-orchid"
                  }`}
                >
                  {item.badge}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-snug">{item.title}</h3>
                <p
                  className={`mt-3 text-sm font-bold ${
                    item.highlight ? "text-white" : "text-plum"
                  }`}
                >
                  {item.target}
                </p>
                <p
                  className={`mt-3 text-[0.95rem] ${
                    item.highlight ? "text-white/85" : "text-ink-soft"
                  }`}
                >
                  {item.desc}
                </p>
                <p
                  className={`mt-auto border-t pt-4 text-sm font-semibold ${
                    item.highlight ? "mt-6 border-white/25" : "mt-6 border-line"
                  }`}
                >
                  Offre non cumulable
                </p>
              </li>
            ))}
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap gap-3">
            <CTAButton href="/inscription">Postuler à une bourse</CTAButton>
            <a
              href="/Admission et inscription 2026-2027.pdf"
              download
              className="btn-hest btn-outline"
            >
              <Download className="size-4" aria-hidden />
              Conditions d&apos;attribution (PDF)
            </a>
          </Reveal>
        </div>
      </section>

      {/* Partenariat FIGS */}
      <section className="surface-mist section">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal direction="fade">
                <p className="eyebrow mb-5">{bourses.kicker}</p>
              </Reveal>
              <h2 className="display-lg">{bourses.subtitle}</h2>
              <p className="mt-5 font-serif text-xl text-plum">{bourses.partner.objective}</p>
              <p className="mt-4 text-lg text-ink-soft">{bourses.partner.description}</p>

              <Reveal as="ul" stagger={0.1} className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {bourses.partner.axes.map((axe) => (
                  <li key={axe.title} className="border-t border-plum/30 pt-4">
                    <h3 className="font-serif text-xl">{axe.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-ink-soft">{axe.text}</p>
                  </li>
                ))}
              </Reveal>
            </div>

            <Reveal className="on-dark self-start rounded-lg bg-plum-deep p-8 text-white sm:p-10 lg:col-span-6">
              <p className="eyebrow">Partenaire officiel</p>
              <h3 className="mt-3 font-serif text-4xl">{bourses.partner.name}</h3>
              <p className="mt-4 text-white/80">
                {bourses.partner.tagline}. Poursuivez vos études dans les plus grandes
                métropoles universitaires françaises avec validation de vos crédits HEST.
              </p>
              <h4 className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-lilac">
                Écoles partenaires du réseau
              </h4>
              <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
                {bourses.partner.partnerSchools.map((sch) => (
                  <li
                    key={sch.name}
                    className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="font-semibold">{sch.name}</span>
                    <span className="text-sm text-white/70 sm:text-right">{sch.domain}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Campus */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Implantation"
            title="13 campus universitaires en France"
            intro="Une présence dans les grands pôles économiques et d'innovation français."
          />
          <Reveal
            as="ul"
            stagger={0.05}
            className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4"
          >
            {bourses.campuses.map((item) => (
              <li key={item.city} className="bg-white p-5">
                <MapPin className="size-5 text-plum" aria-hidden />
                <p className="mt-3 font-serif text-xl text-plum-deep">{item.city}</p>
                <p className="text-sm text-ink-soft">{item.region}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Procédure */}
      <section className="surface-mist section">
        <div className="wrap">
          <SectionHead
            eyebrow="Marche à suivre"
            title="Procédure d'admission et accompagnement"
            intro="L'équipe académique de la HEST vous accompagne à chaque étape de votre mobilité internationale."
          />
          <Reveal
            as="ol"
            stagger={0.12}
            className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          >
            {bourses.procedureSteps.map((step) => (
              <li key={step.step} className="border-t-2 border-plum pt-5">
                <span className="font-serif text-5xl leading-none text-orchid">{step.step}</span>
                <h3 className="mt-4 font-serif text-xl">{step.title}</h3>
                <p className="mt-3 text-[0.95rem] text-ink-soft">{step.description}</p>
              </li>
            ))}
          </Reveal>

          <Reveal className="on-dark mt-16 flex flex-col gap-6 rounded-lg bg-plum p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="display-md">Prêt à bâtir votre parcours international ?</h3>
              <p className="mt-2 max-w-xl text-white/85">
                Contactez notre cellule d&apos;orientation ou inscrivez-vous pour bénéficier des
                bourses disponibles pour la rentrée 2026-2027.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CTAButton href="/inscription" variant="accent">
                S&apos;inscrire en ligne
              </CTAButton>
              <CTAButton href="/contact" variant="ghost">
                Prendre rendez-vous
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
