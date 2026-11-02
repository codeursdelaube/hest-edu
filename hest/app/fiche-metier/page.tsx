"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Download,
  FileText,
  HardHat,
  Laptop,
  Maximize2,
  Megaphone,
  X,
  type LucideIcon,
} from "lucide-react";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/home/SectionHead";
import Reveal from "@/components/motion/Reveal";

const fichesImages = [
  {
    id: 1,
    title: "Volet 1 : pôles Numérique, Gestion et Management",
    src: "/fiches-metiers-1.jpg",
    alt: "Fiches métiers HEST, volet 1 : informatique, gestion des entreprises et commerce",
    subtitle: "Débouchés professionnels en Informatique, Gestion des Entreprises et Commerce",
  },
  {
    id: 2,
    title: "Volet 2 : pôles Sciences, Ingénierie et BTP",
    src: "/fiches-metiers-2.jpg",
    alt: "Fiches métiers HEST, volet 2 : bâtiment, génie civil, réseaux et télécoms",
    subtitle: "Débouchés professionnels en Bâtiment, Génie Civil, Réseaux et Télécoms",
  },
];

const domainCareers: { title: string; icon: LucideIcon; careers: string[] }[] = [
  {
    title: "Sciences & Technologies de l'Information",
    icon: Laptop,
    careers: [
      "Administrateur Systèmes, Réseaux & Cloud",
      "Développeur Web & Ingénieur Logiciel",
      "Spécialiste Cybersécurité & Audit SI",
      "Analyste Big Data & Intelligence Artificielle",
      "Chef de Projet Digital & Transformation Numérique",
    ],
  },
  {
    title: "Génie Civil & Sciences de l'Ingénieur",
    icon: HardHat,
    careers: [
      "Conducteur et Chef de Travaux BTP",
      "Technicien Supérieur Dessinateur-Projeteur",
      "Ingénieur Suivi de Chantiers & Infrastructures",
      "Expert en Énergies Renouvelables & Électrotechnique",
      "Chargé d'Études Techniques et Topographiques",
    ],
  },
  {
    title: "Sciences Économiques & de Gestion",
    icon: BarChart3,
    careers: [
      "Responsable Administratif & Financier (RAF)",
      "Comptable Agréé & Auditeur Interne / Externe",
      "Contrôleur de Gestion & Gestionnaire de Trésorerie",
      "Analyste Financier & Conseiller en Banque / Microfinance",
      "Gestionnaire des Marchés Publics & Privés",
    ],
  },
  {
    title: "Commerce, Marketing & Communication",
    icon: Megaphone,
    careers: [
      "Responsable Marketing Stratégique & Digital",
      "Directeur Commercial & Gestionnaire Grands Comptes",
      "Responsable Transit, Logistique & Commerce International",
      "Chargé de Communication Institutionnelle & RP",
      "Community Manager & Créateur de Contenu de Marque",
    ],
  },
];

export default function FicheMetierPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<number>(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const active = fichesImages.find((f) => f.id === activeTab) ?? fichesImages[0];

  // Lightbox : Échap, focus sur le bouton Fermer, scroll de page bloqué.
  useEffect(() => {
    if (!selectedImage) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedImage(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [selectedImage]);

  return (
    <>
      <PageHero
        title="Fiches métiers et débouchés"
        breadcrumb="Accueil / Fiches Métiers"
        subtitle="À quels métiers prépare la HEST ? Consultez les fiches détaillées de notre livret officiel."
      />

      {selectedImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de la fiche métier"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-plum-night/95 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-h-[95vh] max-w-5xl overflow-auto rounded-md bg-white" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setSelectedImage(null)}
              className="sticky right-0 top-0 float-right z-10 m-3 grid size-11 place-items-center rounded-md bg-plum-deep text-white"
              aria-label="Fermer l'aperçu"
            >
              <X className="size-6" aria-hidden />
            </button>
            <Image
              src={selectedImage}
              alt={active.alt}
              width={1200}
              height={1700}
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      ) : null}

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Orientation et insertion"
            title="Nos fiches métiers"
            intro="Chaque filière est pensée pour garantir une adéquation entre le contenu pédagogique et les exigences des recruteurs, au Togo comme à l'international."
            action={
              <div className="flex flex-wrap gap-3">
                <a href="/HEST.pdf" download="HEST-Fiches-Metiers.pdf" className="btn-hest btn-solid">
                  <Download className="size-4" aria-hidden />
                  Catalogue HEST (PDF)
                </a>
                <a
                  href="/Admission et inscription 2026-2027.pdf"
                  download="Admission-HEST-2026-2027.pdf"
                  className="btn-hest btn-outline"
                >
                  <FileText className="size-4" aria-hidden />
                  Dossier d&apos;inscription (PDF)
                </a>
              </div>
            }
          />

          <div className="mt-14">
            <div role="tablist" aria-label="Volets des fiches métiers" className="flex flex-wrap gap-2 border-b border-line">
              {fichesImages.map((fiche) => (
                <button
                  key={fiche.id}
                  type="button"
                  role="tab"
                  id={`tab-${fiche.id}`}
                  aria-selected={activeTab === fiche.id}
                  aria-controls="fiche-panel"
                  onClick={() => setActiveTab(fiche.id)}
                  className={`-mb-px border-b-2 px-5 py-3 font-semibold transition-colors ${
                    activeTab === fiche.id
                      ? "border-plum text-plum"
                      : "border-transparent text-ink-soft hover:text-plum-deep"
                  }`}
                >
                  Volet {fiche.id}
                </button>
              ))}
            </div>

            <div id="fiche-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="mt-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-serif text-2xl">{active.title}</h3>
                  <p className="text-ink-soft">{active.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(active.src)}
                    className="btn-hest btn-outline !min-h-11 !py-2"
                  >
                    <Maximize2 className="size-4" aria-hidden />
                    Agrandir
                  </button>
                  <a
                    href={active.src}
                    download={`HEST-Fiche-Metier-${active.id}.jpg`}
                    className="btn-hest btn-solid !min-h-11 !py-2"
                  >
                    <Download className="size-4" aria-hidden />
                    Télécharger
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedImage(active.src)}
                className="mt-6 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-plum-mist"
                aria-label={`Agrandir : ${active.alt}`}
              >
                <Image
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  width={1400}
                  height={1980}
                  className="h-auto w-full object-contain"
                  priority
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-mist section">
        <div className="wrap">
          <SectionHead
            eyebrow="Panorama des carrières"
            title="À quels métiers prépare la HEST ?"
            intro="Une sélection des postes occupés par nos diplômés en entreprise et dans les institutions."
          />
          <Reveal
            as="ul"
            stagger={0.1}
            className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          >
            {domainCareers.map((domain) => (
              <li key={domain.title} className="card-line p-6">
                <domain.icon className="size-8 text-plum" aria-hidden />
                <h3 className="mt-4 font-serif text-xl leading-snug">{domain.title}</h3>
                <ul className="mt-5 space-y-3 text-[0.95rem] text-ink-soft">
                  {domain.careers.map((career) => (
                    <li key={career} className="border-t border-line pt-3">
                      {career}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>

          <Reveal className="on-dark mt-16 flex flex-col gap-6 rounded-lg bg-plum-deep p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow mb-3">Votre avenir commence ici</p>
              <h3 className="display-md">Besoin d&apos;un conseil d&apos;orientation ?</h3>
              <p className="mt-2 max-w-xl text-white/80">
                Nos conseillers vous reçoivent sur le campus ou par WhatsApp pour analyser votre
                dossier.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CTAButton href="/inscription" variant="accent">
                S&apos;inscrire
              </CTAButton>
              <CTAButton href="/contact" variant="ghost">
                Nous contacter
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
