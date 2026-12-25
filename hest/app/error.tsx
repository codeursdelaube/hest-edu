"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

const RELOAD_KEY = "hest-route-recovery-path";

function isRecoverableLoadError(error: Error): boolean {
  const text = `${error.name} ${error.message}`.toLowerCase();
  return (
    text.includes("chunkloaderror") ||
    text.includes("loading chunk") ||
    text.includes("failed to fetch") ||
    text.includes("dynamically imported module") ||
    text.includes("notfounderror") ||
    text.includes("insertbefore") ||
    text.includes("removechild")
  );
}

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (!isRecoverableLoadError(error)) return;

    try {
      const currentPath = window.location.pathname + window.location.search;
      if (sessionStorage.getItem(RELOAD_KEY) !== currentPath) {
        sessionStorage.setItem(RELOAD_KEY, currentPath);
        window.location.reload();
      }
    } catch {
      /* sessionStorage indisponible */
    }
  }, [error]);

  return (
    <section className="section">
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="eyebrow mb-4">Chargement interrompu</p>
        <h1 className="display-md max-w-xl text-plum-deep">
          La page n&apos;a pas pu s&apos;afficher correctement
        </h1>
        <p className="lead mt-4 max-w-lg">
          Une mise à jour du site ou une coupure réseau passagère peut provoquer ce blocage.
          Actualisez la page pour afficher la dernière version.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-hest btn-solid"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Actualiser la page
          </button>
          <button type="button" onClick={() => reset()} className="btn-hest btn-outline">
            Réessayer
          </button>
          <Link href="/" className="btn-hest btn-outline">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
