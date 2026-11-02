/** Bandeau défilant (CSS pur). La liste est dupliquée pour une boucle continue ; la copie est masquée aux lecteurs d'écran. */
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee on-dark overflow-hidden bg-plum py-6 text-white" role="presentation">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                <span className="px-8">{item}</span>
                <span className="size-2.5 rounded-full bg-lilac" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
