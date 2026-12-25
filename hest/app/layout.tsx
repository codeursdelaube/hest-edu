import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TopBar from "@/components/TopBar";
import HolidayLayer from "@/components/holiday/HolidayLayer";
import { site } from "@/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hest-edu.net"),
  title: {
    default: `${site.name} — ${site.legalName}`,
    template: `%s — ${site.name}`,
  },
  description:
    "École des Hautes Études de Sciences et Technologies à Lomé, Togo. Formations BTS, Licence et Master. Nous faisons de votre réussite notre métier.",
  openGraph: {
    title: `${site.name} — ${site.legalName}`,
    description: site.tagline,
    locale: "fr_TG",
    type: "website",
    images: [{ url: site.ogImage, alt: "Logo HEST" }],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-theme="hest"
      suppressHydrationWarning
      className={`${bricolage.variable} ${figtree.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-base-100 font-sans text-base-content">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <TopBar />
        <HolidayLayer />
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1 outline-none overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
