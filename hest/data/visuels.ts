export const domainVisuals: Record<
  string,
  { image: string; alt: string; teaser: string }
> = {
  "sciences-technologies": {
    image: "/domaines/code.jpg",
    alt: "Étudiants travaillant ensemble sur du code informatique",
    teaser: "Informatique, génie logiciel, électronique et sciences de l’ingénieur.",
  },
  "economie-gestion": {
    image: "/student/sud1.jpeg",
    alt: "Étudiante de la HEST en gestion d'entreprise et entrepreneuriat",
    teaser: "Banque, finance, entrepreneuriat et management des organisations.",
  },
  juridique: {
    image: "/student/im1.jpeg",
    alt: "Étudiante de la HEST consultant les codes juridiques en bibliothèque",
    teaser: "Droit, sciences politiques et administration.",
  },
  "homme-societe": {
    image: "/student/im3.jpeg",
    alt: "Étudiante de la HEST en communication et médias numériques",
    teaser: "Journalisme, cinéma, communication et métiers du tourisme.",
  },
};

export const focusMetiers = [
  {
    title: "Informatique & génie logiciel",
    image: "/student/im4.jpeg",
    alt: "Étudiant de la HEST sur poste informatique et développement",
    href: "/formations#sciences-technologies",
  },
  {
    title: "Électronique",
    image: "/domaines/electronique.jpg",
    alt: "Technicien en atelier de précision",
    href: "/formations#sciences-technologies",
  },
  {
    title: "Droit",
    image: "/student/im2.jpeg",
    alt: "Étudiante de la HEST en sciences juridiques et politiques",
    href: "/formations#juridique",
  },
  {
    title: "Gestion",
    image: "/student/sud1.jpeg",
    alt: "Étudiante de la HEST en gestion et entrepreneuriat",
    href: "/formations#economie-gestion",
  },
];
