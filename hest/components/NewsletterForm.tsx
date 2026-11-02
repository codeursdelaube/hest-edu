"use client";

import { FormEvent } from "react";
import { contact } from "@/data/site";

/** Ouvre le client e-mail avec une demande d'inscription prête à envoyer. */
export default function NewsletterForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const subject = encodeURIComponent("Inscription aux actualités HEST");
    const body = encodeURIComponent(
      `Bonjour,\n\nMerci d'ajouter l'adresse ${email} à la liste des actualités HEST.`
    );
    window.location.href = `mailto:${contact.emails.info}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Adresse e-mail
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Votre adresse e-mail"
        className="h-13 min-h-[3.25rem] flex-1 rounded-full border border-white/30 bg-white px-6 text-ink placeholder:text-ink-soft"
      />
      <button type="submit" className="btn-hest btn-light shrink-0">
        S&apos;abonner
      </button>
    </form>
  );
}
