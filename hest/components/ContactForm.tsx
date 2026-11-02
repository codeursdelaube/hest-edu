"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { contact } from "@/data/site";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-ink-soft/40 bg-white px-5 py-3.5 text-ink placeholder:text-ink-soft/70 focus:border-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum/40";

/** Compose le message et ouvre le client e-mail de l'utilisateur, adressé à l'équipe d'admission. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject") ?? ""));
    const body = encodeURIComponent(
      `${data.get("message") ?? ""}\n\n—\n${data.get("name") ?? ""}\n${data.get("email") ?? ""}`
    );
    window.location.href = `mailto:${contact.emails.admission}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="font-semibold">
            Nom complet <span aria-hidden="true">*</span>
          </label>
          <input id="c-name" name="name" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="c-email" className="font-semibold">
            Adresse e-mail <span aria-hidden="true">*</span>
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="font-semibold">
          Objet <span aria-hidden="true">*</span>
        </label>
        <input id="c-subject" name="subject" required className={fieldClass} />
      </div>
      <div>
        <label htmlFor="c-message" className="font-semibold">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea id="c-message" name="message" required rows={6} className={fieldClass} />
      </div>
      <p className="text-sm text-ink-soft">Les champs marqués d&apos;un * sont obligatoires.</p>
      <button type="submit" className="btn-hest btn-solid">
        Envoyer le message
        <ArrowRight className="size-4" aria-hidden />
      </button>
      <p aria-live="polite" className="text-sm text-ink-soft">
        {sent
          ? `Votre messagerie s'ouvre avec le message prêt à envoyer. Sans application de messagerie, écrivez-nous à ${contact.emails.admission}.`
          : ""}
      </p>
    </form>
  );
}
