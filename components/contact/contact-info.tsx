"use client";

import { useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import type { Locale } from "@/data/navigation";
import { profile } from "@/data/profile";

export function ContactInfo({ locale }: { locale: Locale }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">("idle");
  const en = locale === "en";
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <section className="min-w-0 space-y-4">
      <div className="rounded-xl border border-custom-addition/25 bg-custom-addition/5 p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-custom-addition" />
          {en ? "Open to professional opportunities" : "Otwartość na współpracę zawodową"}
        </h2>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <p className="mb-2 font-mono text-xs text-gray-300">{en ? "Direct email" : "Kontakt e-mail"}</p>
        <div className="flex flex-wrap items-center gap-2">
          <a href={`mailto:${profile.email}`} className="min-w-0 rounded text-sm font-semibold wrap-anywhere text-custom-addition underline underline-offset-4">{profile.email}</a>
          <button type="button" onClick={copyEmail} aria-label={en ? "Copy email address" : "Skopiuj adres e-mail"} className="grid size-11 place-items-center rounded-lg border border-white/15 hover:bg-white/10">
            {copyStatus === "success" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
          </button>
        </div>
        <p aria-live="polite" className="mt-2 text-sm text-gray-200 empty:mt-0">
          {copyStatus === "success" && (en ? "Email address copied." : "Skopiowano adres e-mail.")}
          {copyStatus === "error" && (en ? "Copying failed. You can select the address and copy it manually." : "Kopiowanie się nie powiodło. Zaznacz adres i skopiuj go ręcznie.")}
        </p>
      </div>
      <div className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-5">
        <MapPin size={20} className="mt-0.5 shrink-0 text-custom-addition" aria-hidden />
        <div>
          <p className="font-semibold">{profile.location[locale]}</p>
          <p className="mt-1 text-sm text-gray-300">{en ? "Remote, hybrid or on-site" : "Praca zdalna, hybrydowa lub stacjonarna"}</p>
        </div>
      </div>
    </section>
  );
}
