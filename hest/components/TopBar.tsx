import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { contact } from "@/data/site";

export default function TopBar() {
  return (
    <div className="on-dark bg-plum-deep text-sm text-white">
      <div className="wrap flex items-center justify-between gap-6 py-2.5">
        <Link href="/bourses" className="min-w-0 truncate font-semibold hover:text-lilac">
          Rentrée 2026-2027 : jusqu&apos;à 50&nbsp;% de bourse pour les premiers inscrits
          <span aria-hidden="true"> →</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={`tel:${contact.phones[0].tel}`}
            className="inline-flex items-center gap-2 text-white/85 hover:text-white"
          >
            <Phone className="size-3.5" aria-hidden />
            {contact.phones[0].display}
          </a>
          <a
            href={`mailto:${contact.emails.general}`}
            className="inline-flex items-center gap-2 text-white/85 hover:text-white"
          >
            <Mail className="size-3.5" aria-hidden />
            {contact.emails.general}
          </a>
        </div>
      </div>
    </div>
  );
}
