import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactFAQ from "@/components/ContactFAQ";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/home/SectionHead";
import Reveal from "@/components/motion/Reveal";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & FAQ",
  description:
    "Adresse, téléphones, WhatsApp, courriels, foire aux questions (FAQ) et formulaire de contact HEST à Lomé.",
};

const linkClass = "font-semibold text-plum-deep hover:text-plum";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact & FAQ"
        breadcrumb="Accueil / Contact"
        subtitle="Une question sur nos formations, les bourses ou l'inscription ? Notre équipe vous répond."
      />

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal direction="fade">
              <p className="eyebrow mb-5">Restons en contact</p>
            </Reveal>
            <h2 className="display-lg">Nous sommes à votre écoute</h2>
            <p className="lead mt-5">
              Passez au campus ou échangez directement avec notre équipe.
            </p>

            <Reveal as="dl" stagger={0.1} className="mt-10 divide-y divide-line border-y border-line">
              <div className="flex gap-5 py-6">
                <Phone className="mt-1 size-5 shrink-0 text-plum" aria-hidden />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Téléphone &amp; WhatsApp
                  </dt>
                  <dd className="mt-2 space-y-1">
                    {contact.phones.map((p, i) => (
                      <p key={p.tel}>
                        <a href={`tel:${p.tel}`} className={linkClass}>
                          {p.display}
                        </a>
                        {i === 2 ? <span className="text-ink-soft"> (fixe)</span> : null}
                      </p>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-5 py-6">
                <Mail className="mt-1 size-5 shrink-0 text-plum" aria-hidden />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Adresses électroniques
                  </dt>
                  <dd className="mt-2 space-y-1">
                    <p>
                      <a href={`mailto:${contact.emails.admission}`} className={linkClass}>
                        {contact.emails.admission}
                      </a>
                    </p>
                    <p>
                      <a href={`mailto:${contact.emails.general}`} className={linkClass}>
                        {contact.emails.general}
                      </a>
                    </p>
                  </dd>
                </div>
              </div>
              <div className="flex gap-5 py-6">
                <MapPin className="mt-1 size-5 shrink-0 text-plum" aria-hidden />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Campus
                  </dt>
                  <dd className="mt-2">
                    <p className="font-semibold text-plum-deep">{contact.addressLine}</p>
                    <p className="text-ink-soft">{contact.postal}</p>
                  </dd>
                </div>
              </div>
              <div className="flex gap-5 py-6">
                <Clock className="mt-1 size-5 shrink-0 text-plum" aria-hidden />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    Horaires d&apos;ouverture
                  </dt>
                  <dd className="mt-2">
                    <p>Lundi – Vendredi : 08h00 à 18h00</p>
                    <p>Samedi : 08h00 à 13h00</p>
                  </dd>
                </div>
              </div>
            </Reveal>

            <a
              href={`https://wa.me/22891245050?text=${encodeURIComponent(
                "Bonjour HEST, j'aimerais avoir plus de renseignements."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hest btn-outline mt-8 w-full sm:w-auto"
            >
              <MessageCircle className="size-4" aria-hidden />
              Écrire sur WhatsApp
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-white p-7 shadow-[0_30px_60px_-40px_rgba(24,9,39,0.4)] sm:p-10">
              <h2 className="font-serif text-3xl">Envoyer un message</h2>
              <p className="mt-2 text-ink-soft">
                Notre secrétariat vous répond sous 24 h ouvrées.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-mist section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Foire aux questions"
              title="Les réponses à vos questions"
              intro="Admissions, bourses, vie de campus : l'essentiel en quelques lignes."
            />
          </div>
          <div className="lg:col-span-8">
            <ContactFAQ />
          </div>
        </div>
      </section>

      <section className="section !py-16">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Accès au campus</p>
            <h2 className="display-md">Comment nous trouver à Lomé ?</h2>
            <p className="mt-3 text-ink-soft">
              Situé sur l&apos;Avenue Jean-Paul II à Tokoin Wuiti, le campus est facilement
              accessible en transport ou en taxi, juste avant la Polyclinique le Cœur.
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Tokoin+Wuiti+Lome+Togo"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hest btn-solid shrink-0"
          >
            <MapPin className="size-4" aria-hidden />
            Ouvrir sur Google Maps
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
      </section>
    </>
  );
}
