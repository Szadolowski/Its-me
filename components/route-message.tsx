"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { pageHref, type Locale } from "@/data/navigation";

export default function RouteMessage({ locale, reset }: { locale: Locale; reset?: () => void }) {
  const en = locale === "en";
  const heading = reset
    ? (en ? "Something went wrong" : "Coś poszło nie tak")
    : (en ? "Page not found" : "Nie znaleziono strony");
  return (
    <section className="mx-auto max-w-lg py-16 text-center">
      <AlertTriangle className="mx-auto mb-4 text-custom-addition" size={36} aria-hidden />
      <h1 className="text-3xl font-bold">{heading}</h1>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {reset && <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2">
          <RotateCcw size={16} aria-hidden /> {en ? "Try again" : "Spróbuj ponownie"}
        </button>}
        <Link href={pageHref(locale)} className="inline-flex items-center gap-2 rounded-lg bg-custom-addition px-4 py-2 font-semibold text-custom-main">
          <Home size={16} aria-hidden /> {en ? "Back to home" : "Wróć na stronę główną"}
        </Link>
      </div>
    </section>
  );
}
