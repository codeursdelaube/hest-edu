import { ChevronDown, Mail } from "lucide-react";
import { contact } from "@/data/site";
import { specialtyCount, type Mention } from "@/data/formations";

export default function FormationAccordion({ mentions }: { mentions: Mention[] }) {
  return (
    <div className="border-b border-line">
      {mentions.map((mention) => {
        const count = specialtyCount([mention]);
        return (
          <details key={mention.name} className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 marker:content-none [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-serif text-xl text-plum-deep group-open:text-plum">
                  {mention.name}
                </span>
                <span className="text-sm text-ink-soft">
                  {count} spécialité{count > 1 ? "s" : ""}
                </span>
              </span>
              <ChevronDown
                className="size-5 shrink-0 text-plum transition-transform duration-300 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="pb-6">
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {mention.specialties.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-soft">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-orchid" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${contact.emails.admission}?subject=${encodeURIComponent(
                  `Inscription ${mention.name}`
                )}`}
                className="btn-hest btn-outline mt-6 !min-h-11 !py-2"
              >
                <Mail className="size-4" aria-hidden />
                S&apos;inscrire
              </a>
            </div>
          </details>
        );
      })}
    </div>
  );
}
