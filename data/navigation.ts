export const locales = ["en", "pl"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const navigation = [
  { id: "", label: { en: "Home", pl: "Start" } },
  { id: "about_me", label: { en: "About Me", pl: "O mnie" } },
  { id: "skills", label: { en: "Skills", pl: "Kompetencje" } },
  { id: "projects", label: { en: "Projects", pl: "Projekty" } },
  { id: "contact", label: { en: "Contact", pl: "Kontakt" } },
] as const;

export type PageId = (typeof navigation)[number]["id"];

export function pageHref(locale: Locale, page: PageId = "") {
  const prefix = locale === "pl" ? "/pl" : "";
  return (page ? `${prefix}/${page}` : prefix) || "/";
}

export function translatedPath(pathname: string, locale: Locale) {
  const suffix = pathname.replace(/^\/(en|pl)(?=\/|$)/, "").replace(/\/$/, "");
  return ((locale === "pl" ? "/pl" : "") + suffix) || "/";
}
