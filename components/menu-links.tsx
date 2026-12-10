"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, pageHref, translatedPath, type Locale } from "@/data/navigation";

export default function MenuLinks({ locale, onNavigate }: { locale: Locale; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label={locale === "en" ? "Main navigation" : "Nawigacja główna"}>
      <ul className="flex flex-col gap-1 lg:flex-row lg:items-center xl:gap-2">
        {navigation.map(({ id, label }) => {
          const href = pageHref(locale, id);
          const isActive = pathname === href;
          return (
            <li key={id}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (locale === "en" && !id) rememberLanguage("en");
                  onNavigate?.();
                }}
                className={`block whitespace-nowrap rounded-md px-2.5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-custom-addition ${isActive ? "bg-custom-addition/10 text-custom-addition" : "text-gray-300"}`}
              >
                {label[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function rememberLanguage(locale: Locale) {
  document.cookie = `portfolio-language=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other = locale === "en" ? "pl" : "en";
  return (
    <nav aria-label={locale === "en" ? "Language" : "Język"} className="shrink-0 rounded-lg border border-white/15 p-1 font-mono text-xs">
      <ul className="flex items-center gap-1">
        {(["pl", "en"] as const).map((language) => (
          <li key={language}>
            {language === other ? (
              <Link
                href={translatedPath(pathname, language)}
                prefetch={false}
                hrefLang={language}
                lang={language}
                aria-label={language === "pl" ? "PL – Polski" : "EN – English"}
                onClick={() => rememberLanguage(language)}
                className="flex min-h-8 min-w-9 items-center justify-center rounded px-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                {language.toUpperCase()}
              </Link>
            ) : (
              <span aria-current="true" lang={language} className="flex min-h-8 min-w-9 items-center justify-center rounded bg-custom-addition/15 px-2 font-bold text-custom-addition">
                {language.toUpperCase()}
                <span className="sr-only"> {language === "pl" ? "Polski" : "English"}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
