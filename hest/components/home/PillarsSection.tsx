import Link from "next/link";
import { ArrowUpRight, Briefcase, Globe2, ShieldCheck, Wallet } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "@/components/motion/Reveal";

const pillars = [
  {
    icon: ShieldCheck,
    tag: "Reconnaissance",
    title: "Des diplômes agréés et homologués par l'État",
    text: "Nos programmes BTS, Licence et Master respectent les maquettes pédagogiques nationales et les standards LMD internationaux.",
    cta: { href: "/formations", label: "Voir les programmes" },
    wide: true,
  },
  {
    icon: Globe2,
    tag: "Mobilité",
    title: "Une passerelle vers 13 métropoles françaises",
    text: "Grâce à la convention avec FIGS Éducation, poursuivez vos études à Paris, Lyon, Toulouse, Bordeaux, Nantes ou Lille.",
    cta: { href: "/bourses", label: "Découvrir la mobilité" },
  },
  {
    icon: Wallet,
    tag: "Accessibilité",
    title: "Des bourses jusqu'à 50 % et des paiements échelonnés",
    text: "Bourses, réductions d'inscription anticipée, tarif nouveaux bacheliers et paiement en plusieurs tranches.",
    cta: { href: "/inscription", label: "Tarifs et bourses" },
  },
  {
    icon: Briefcase,
    tag: "Insertion",
    title: "Une formation tournée vers l'entreprise",
    text: "Stages, séminaires animés par des dirigeants, équipements adaptés et réseau d'anciens diplômés au Togo, dans la sous-région et en Europe.",
    cta: { href: "/fiche-metier", label: "Explorer les métiers" },
    wide: true,
  },
];

export default function PillarsSection() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="Pourquoi la HEST"
          title="Quatre raisons de nous rejoindre"
          intro="Un établissement exigeant, ouvert sur le monde, qui rend la réussite accessible."
        />

        <Reveal
          as="ul"
          stagger={0.12}
          className="mt-14 grid gap-5 md:grid-cols-6 lg:mt-20"
        >
          {pillars.map((p, i) => {
            const dark = i === 0 || i === 3;
            return (
              <li
                key={p.tag}
                className={p.wide ? "md:col-span-4" : "md:col-span-2"}
              >
                <Link
                  href={p.cta.href}
                  className={`group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-1.5 ${
                    dark ? "aurora on-dark text-white" : "bg-plum-mist text-plum-deep"
                  }`}
                >
                  <span className="flex items-start justify-between">
                    <span
                      className={`grid size-14 place-items-center rounded-2xl ${
                        dark ? "bg-white/15 text-white" : "bg-white text-plum"
                      }`}
                    >
                      <p.icon className="size-7" aria-hidden />
                    </span>
                    <span
                      className={`grid size-11 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${
                        dark
                          ? "border-white/40 group-hover:bg-white group-hover:text-plum-deep"
                          : "border-plum/30 group-hover:bg-plum group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-10 block">
                    <span
                      className={`text-sm font-bold ${dark ? "text-lilac" : "text-plum"}`}
                    >
                      {p.tag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-[1.1] sm:text-3xl">
                      {p.title}
                    </h3>
                    <span
                      className={`mt-3 block max-w-xl ${dark ? "text-white/80" : "text-ink-soft"}`}
                    >
                      {p.text}
                    </span>
                    <span className="sr-only">{p.cta.label}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
