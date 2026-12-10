import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import type { Locale } from "@/data/navigation";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/icons/github-icon";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import NavInformation from "@/components/nav-information";
import MobileMenu from "@/components/mobile-menu";
import MenuLinks, { LanguageSwitch } from "@/components/menu-links";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export default function PortfolioLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-custom-main text-white antialiased`}>
        <a href="#main-content" className="sr-only z-100 rounded bg-custom-addition p-3 text-black focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          {locale === "en" ? "Skip to content" : "Przejdź do treści"}
        </a>
        <div className="sticky top-0 z-30 border-b border-white/10 bg-custom-main/90 backdrop-blur-md lg:hidden">
          <MobileMenu locale={locale} />
        </div>
        <div className="mx-auto flex min-h-dvh max-w-480">
          <aside className="fixed top-0 z-20 hidden h-dvh w-80 flex-col overflow-y-auto border-r border-white/10 bg-custom-main/50 p-8 text-center backdrop-blur-sm lg:flex">
            <div className="group relative mx-auto mb-6 size-44 shrink-0 overflow-hidden rounded-full border border-white/10 bg-linear-to-b from-white/5 to-black shadow-2xl">
              <div className="absolute inset-0 rounded-full bg-custom-addition/20 opacity-0 blur-2xl transition-opacity group-hover:opacity-50" />
              <Image src="/face-no-bg.png" alt="" fill sizes="176px" className="scale-120 object-contain object-bottom opacity-90 transition-transform duration-500 group-hover:scale-140" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <p className="text-2xl font-bold tracking-tight">{profile.name}</p>
            <p className="mt-1 font-mono text-sm uppercase tracking-wide text-custom-addition">{profile.role[locale]}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-gray-300">
              {profile.focus[locale].map((area) => <li key={area}>{area}</li>)}
            </ul>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <NavInformation href={profile.github} svg={<GithubIcon size={22} />}>GitHub</NavInformation>
              <NavInformation href={profile.linkedin} svg={<LinkedinIcon size={22} />}>LinkedIn</NavInformation>
            </div>
          </aside>
          <div className="min-w-0 flex-1 lg:pl-80">
            <header className="sticky top-0 z-10 hidden min-h-20 items-center justify-end gap-3 border-b border-white/10 bg-custom-main/90 px-4 backdrop-blur-md lg:flex xl:gap-6 xl:px-10">
              <MenuLinks locale={locale} />
              <LanguageSwitch locale={locale} />
            </header>
            <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl px-5 py-8 md:p-10">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
