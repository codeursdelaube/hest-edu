import type { Metadata } from "next";
import { Suspense } from "react";
import FormationsExplorer from "@/components/FormationsExplorer";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Parcours BTS, Licence et Master à la HEST : quatre domaines, mentions et spécialités.",
};

export default function FormationsPage() {
  return (
    <>
      <PageHero
        title="Formations"
        breadcrumb="Accueil / Formations"
        subtitle="Quatre domaines, trois cycles : choisissez un cycle, puis ouvrez les mentions pour consulter les spécialités."
      />
      <section className="section">
        <div className="wrap">
          <div>
            <Suspense fallback={<p role="status">Chargement des formations…</p>}>
              <FormationsExplorer />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
