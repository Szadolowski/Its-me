import type { Metadata } from "next";
import { pageHref, type Locale, type Localized, type PageId } from "./navigation";
import { profile } from "./profile";

const pageMetadata: Record<PageId, Localized<{ title: string; description: string }>> = {
  "": {
    en: { title: "IT Infrastructure & Software Development", description: "IT Systems Administrator with experience in infrastructure, automation, networking and commercial web applications." },
    pl: { title: "Infrastruktura IT i tworzenie oprogramowania", description: "Administrator systemów IT z doświadczeniem w infrastrukturze, automatyzacji, sieciach i komercyjnych aplikacjach webowych." },
  },
  about_me: {
    en: { title: "About Me", description: "Professional experience and education in IT infrastructure, software development and automation." },
    pl: { title: "O mnie", description: "Doświadczenie zawodowe i edukacja w zakresie infrastruktury IT, tworzenia oprogramowania i automatyzacji." },
  },
  skills: {
    en: { title: "Skills", description: "Technologies I use in systems administration, software projects and automation." },
    pl: { title: "Kompetencje", description: "Technologie, których używam w administracji systemami, projektach programistycznych i automatyzacji." },
  },
  projects: {
    en: { title: "Projects", description: "Selected commercial, academic, personal and infrastructure projects." },
    pl: { title: "Projekty", description: "Wybrane projekty komercyjne, uczelniane, własne i infrastrukturalne." },
  },
  contact: {
    en: { title: "Contact", description: "Get in touch about infrastructure, software development or professional opportunities." },
    pl: { title: "Kontakt", description: "Skontaktuj się w sprawie infrastruktury, tworzenia oprogramowania lub współpracy zawodowej." },
  },
};

export function getMetadata(locale: Locale, page: PageId): Metadata {
  const { title: section, description } = pageMetadata[page][locale];
  const title = page ? `${section} | ${profile.name}` : `${profile.name} | ${section}`;
  const canonical = pageHref(locale, page);
  const image = locale === "pl" ? "/social-card-pl.jpg" : "/social-card.jpg";
  return {
    metadataBase: new URL(profile.url),
    title,
    description,
    alternates: {
      canonical,
      languages: { en: pageHref("en", page), pl: pageHref("pl", page), "x-default": pageHref("en", page) },
    },
    openGraph: {
      type: "website",
      title,
      description,
      siteName: profile.name,
      url: canonical,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      alternateLocale: [locale === "pl" ? "en_US" : "pl_PL"],
      images: [{ url: image, width: 1200, height: 630, alt: `${profile.name} | ${profile.role[locale]}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
