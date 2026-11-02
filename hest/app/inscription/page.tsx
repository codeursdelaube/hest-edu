"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Download, Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/home/SectionHead";
import Reveal from "@/components/motion/Reveal";
import {
  licencePieces,
  masterPieces,
  residenceText,
  scholarshipOffers,
  tuitionCycles,
  vaeText,
} from "@/data/inscription";
import { contact, inscriptionOnlineUrl } from "@/data/site";

function Checklist({
  eyebrow,
  title,
  pieces,
}: {
  eyebrow: string;
  title: string;
  pieces: string[];
}) {
  const uid = useId();
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const done = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((done / pieces.length) * 100);

  return (
    <div className="card-line p-7 sm:p-9">
      <p className="eyebrow">{eyebrow}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <h3 className="font-serif text-3xl">{title}</h3>
        <p className="text-sm font-bold tabular-nums text-plum" aria-live="polite">
          {done}/{pieces.length} pièces
        </p>
      </div>
      <div
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Dossier ${title} complété à ${progress} %`}
      >
        <div
          className="h-full bg-plum transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ul className="mt-6 divide-y divide-line">
        {pieces.map((piece, i) => {
          const id = `${uid}-${i}`;
          return (
            <li key={piece}>
              <label htmlFor={id} className="flex cursor-pointer items-start gap-4 py-4">
                <input
                  id={id}
                  type="checkbox"
                  checked={!!checked[i]}
                  onChange={() => setChecked((p) => ({ ...p, [i]: !p[i] }))}
                  className="checkbox checkbox-primary mt-0.5 size-6 shrink-0 rounded"
                />
                <span className={checked[i] ? "text-ink-soft line-through decoration-plum/40" : ""}>
                  {piece}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function InscriptionPage() {
  const ctaHref =
    inscriptionOnlineUrl ||
    `mailto:${contact.emails.admission}?subject=Candidature%20HEST%202026-2027`;

  return (
    <>
      <PageHero
        title="Admission et inscription 2026-2027"
        breadcrumb="Accueil / Inscription"
        subtitle="Conditions d'admission, grille officielle des tarifs par cycle et préparation de votre dossier de candidature."
        kicker="Inscriptions ouvertes"
      />

      {/* Bourses */}
      <section className="on-dark bg-plum text-white section !py-14 lg:!py-20">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Rentrée académique 2026-2027</p>
              <h2 className="display-md">Bourses et réductions</h2>
              <p className="mt-3 text-white/85">
                Des réductions non cumulables pour les inscriptions anticipées et les nouveaux
                bacheliers.
              </p>
            </div>
            <a
              href="/Admission et inscription 2026-2027.pdf"
              download="Admission-HEST-2026-2027.pdf"
              className="btn-hest btn-light shrink-0"
            >
              <Download className="size-4" aria-hidden />
              Guide officiel (PDF)
            </a>
          </div>
          <Reveal
            as="ul"
            stagger={0.1}
            className="mt-10 grid gap-px bg-white/20 sm:grid-cols-2 lg:grid-cols-4"
          >
            {scholarshipOffers.map((offer) => (
              <li key={offer.label} className="bg-plum p-6">
                <p className="font-serif text-2xl text-lilac">{offer.label}</p>
                <p className="mt-2 text-[0.95rem] text-white/85">{offer.detail}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Tarifs */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Transparence budgétaire"
            title="Coût de la formation par cycle"
            intro="Tarifs officiels et échéancier des versements pour l'année académique 2026-2027."
          />

          <Reveal as="div" stagger={0.12} className="mt-14 grid gap-6 lg:grid-cols-3">
            {tuitionCycles.map((c, idx) => (
              <article key={c.cycle} className="card-line flex flex-col p-7">
                <p className="eyebrow">Cycle 0{idx + 1}</p>
                <h3 className="mt-3 font-serif text-2xl">{c.cycle}</h3>
                <p className="mt-3 font-serif text-4xl text-plum">{c.scolarite}</p>

                <dl className="mt-6 divide-y divide-line border-y border-line text-[0.95rem]">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-soft">Frais d&apos;inscription</dt>
                    <dd className="font-semibold">{c.inscription}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-soft">Tenues officielles</dt>
                    <dd className="font-semibold">{c.tenues}</dd>
                  </div>
                </dl>
                {c.tenues !== "—" ? (
                  <p className="mt-2 text-sm text-ink-soft">
                    Tenues incluses : 1 costume 4 pièces, 1 cravate ou foulard, 2 t-shirts officiels.
                  </p>
                ) : null}

                <h4 className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-plum-deep">
                  Échéancier des tranches
                </h4>
                <ol className="mt-3 flex-1 space-y-2.5">
                  {c.tranches.map((t) => (
                    <li
                      key={t.label}
                      className="flex items-start justify-between gap-4 text-[0.95rem]"
                    >
                      <span className="text-ink-soft">{t.label}</span>
                      <span className="shrink-0 text-right font-semibold">{t.montant}</span>
                    </li>
                  ))}
                </ol>

                <a
                  href={`mailto:${contact.emails.admission}?subject=Candidature%20Cycle%20${encodeURIComponent(c.cycle)}`}
                  className="btn-hest btn-outline mt-8"
                >
                  Postuler en {c.cycle.split(" ")[0]}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </article>
            ))}
          </Reveal>

          <Reveal className="mt-8 flex items-start gap-4 rounded-lg border border-orchid/40 bg-orchid/5 p-6">
            <AlertCircle className="mt-0.5 size-6 shrink-0 text-orchid" aria-hidden />
            <div>
              <p className="font-bold text-plum-deep">Matériel informatique obligatoire</p>
              <p className="mt-1 text-ink-soft">
                Chaque étudiant doit disposer d&apos;un ordinateur portable en bon état de
                fonctionnement, ou prévoir 300 000 FCFA pour un ordinateur neuf configuré, à
                retirer dans l&apos;établissement.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pièces */}
      <section className="surface-mist section">
        <div className="wrap">
          <SectionHead
            eyebrow="Constitution du dossier"
            title="Pièces requises pour l'admission"
            intro="Cochez les pièces au fur et à mesure pour vérifier que votre dossier est complet."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Checklist eyebrow="1er cycle universitaire" title="BTS & Licence" pieces={licencePieces} />
            <Checklist eyebrow="2ᵉ cycle universitaire" title="Master" pieces={masterPieces} />
          </div>
        </div>
      </section>

      {/* VAE & résidence */}
      <section className="section">
        <div className="wrap grid gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Équivalences et passerelles</p>
            <h2 className="display-md">Validation des acquis et études antérieures</h2>
            <p className="mt-5 text-lg text-ink-soft">{vaeText}</p>
            <Link href="/contact" className="link-arrow mt-6">
              Contacter la commission pédagogique
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4">Logement étudiant</p>
            <h2 className="display-md">Résidence universitaire HEST</h2>
            <p className="mt-5 text-lg text-ink-soft">{residenceText}</p>
            <p className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-4xl text-plum">35 000 FCFA</span>
              <span className="text-ink-soft">par mois, eau et Wi-Fi inclus</span>
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              Places limitées : réservation recommandée dès la confirmation d&apos;inscription.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Action */}
      <section className="on-dark bg-plum-night text-white section">
        <div className="wrap max-w-4xl text-center">
          <p className="eyebrow mb-5 justify-center">Démarrer votre inscription</p>
          <h2 className="display-lg">Rejoignez la promotion 2026-2027</h2>
          <p className="lead mx-auto mt-5 max-w-2xl !text-white/80">
            Nos équipes d&apos;admission vous orientent, vérifient votre dossier et finalisent votre
            inscription.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={ctaHref} className="btn-hest btn-light">
              <Mail className="size-4" aria-hidden />
              Déposer mon dossier par e-mail
            </a>
            <a
              href={`https://wa.me/22891245050?text=${encodeURIComponent(
                "Bonjour HEST, je souhaite avoir des informations sur les inscriptions 2026-2027."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hest btn-outline-light"
            >
              <Phone className="size-4" aria-hidden />
              WhatsApp admission
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
          <p className="mt-10 border-t border-white/20 pt-6 text-sm text-white/70">
            Campus : {contact.addressLine}, Lomé — Togo
          </p>
        </div>
      </section>
    </>
  );
}
