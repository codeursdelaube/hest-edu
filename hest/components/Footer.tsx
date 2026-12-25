import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { contact, nav, site } from "@/data/site";
import CTAButton from "./CTAButton";
import { HolidayFooterGarland, HolidayFooterTrees } from "./holiday/HolidayDecorations";

function SocialGlyph({
  kind,
  className,
}: {
  kind: (typeof contact.socials)[number]["kind"];
  className?: string;
}) {
  const paths = {
    linkedin:
      "M6.5 9H4V20h2.5V9ZM5.25 4A1.5 1.5 0 1 0 5.26 7 1.5 1.5 0 0 0 5.25 4ZM20 20h-2.5v-5.6c0-1.9-.7-2.6-1.7-2.6-1.2 0-1.8.8-2.1 1.6-.1.3-.1.6-.1.9V20H11V9h2.4v1.5c.5-.8 1.6-1.9 3.4-1.9 2.3 0 3.2 1.5 3.2 4.4V20Z",
    instagram:
      "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm10 1.8H7A2.2 2.2 0 0 0 4.8 7v10A2.2 2.2 0 0 0 7 19.2h10A2.2 2.2 0 0 0 19.2 17V7A2.2 2.2 0 0 0 17 4.8ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8Zm4.4-2.9a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Z",
    facebook:
      "M13.5 20v-7h2.4l.4-2.6h-2.8V8.8c0-.8.2-1.3 1.4-1.3H16.5V5.1A19 19 0 0 0 14.2 5c-2.3 0-3.8 1.4-3.8 3.9v1.5H8v2.6h2.4V20h3.1Z",
    tiktok:
      "M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v2.4c-1.5 0-2.9-.5-4.1-1.3v6.6c0 3.4-2.7 6.1-6.2 6.1S2.6 18.8 2.6 15.4c0-3.3 2.6-6 5.9-6.1v2.5c-1.9.1-3.4 1.7-3.4 3.6 0 2 1.6 3.6 3.6 3.6s3.6-1.6 3.6-3.6V3h2.2Z",
  };

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d={paths[kind]} />
    </svg>
  );
}

export default function Footer() {
  const socials = contact.socials.filter((s) => s.href);

  return (
    <footer className="aurora on-dark relative overflow-hidden text-white">
      <HolidayFooterGarland />
      <div className="wrap relative pt-20 lg:pt-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-end gap-5">
            <HolidayFooterTrees />
            <h2 className="display-lg max-w-3xl">
              Votre réussite commence <span className="text-gradient">ici</span>.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <CTAButton href="/inscription" variant="accent">
              Candidater en ligne
            </CTAButton>
            <CTAButton href="/contact" variant="ghost">
              Parler à un conseiller
            </CTAButton>
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/15 pt-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
          <div>
            <Image
              src={site.logo}
              alt="HEST"
              width={160}
              height={54}
              className="mb-5 h-12 w-auto rounded-xl bg-white p-1.5"
            />
            <p className="max-w-xs text-white/75">{site.legalName}</p>
            <p className="mt-3 max-w-xs font-display text-lg font-semibold text-lilac">
              Discipline · Travail · Rigueur
            </p>
          </div>

          <nav aria-label="Pied de page">
            <p className="mb-4 text-sm font-bold text-lilac">Navigation</p>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/85 hover:text-lilac">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-sm font-bold text-lilac">Nous trouver</p>
            <ul className="space-y-4 text-white/85">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-lilac" aria-hidden />
                <span>
                  {contact.addressLine}
                  <br />
                  {contact.postal}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-lilac" aria-hidden />
                <span>
                  {contact.phones.map((p, i) => (
                    <span key={p.tel}>
                      {i > 0 ? " · " : ""}
                      <a href={`tel:${p.tel}`} className="hover:text-lilac">
                        {p.display}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-lilac" aria-hidden />
                <a href={`mailto:${contact.emails.general}`} className="hover:text-lilac">
                  {contact.emails.general}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold text-lilac">Suivez-nous</p>
            <ul className="flex flex-wrap gap-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-12 place-items-center rounded-full border border-white/25 transition-colors hover:border-white hover:bg-white hover:text-plum-deep"
                    aria-label={`${social.label} (nouvel onglet)`}
                  >
                    <SocialGlyph kind={social.kind} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Signature typographique */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none px-4 text-center font-display text-[30vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.06] lg:text-[22rem]"
      >
        HEST
      </p>

      <div className="relative border-t border-white/15">
        <p className="wrap py-5 text-sm text-white/70" suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name} — {site.legalName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
