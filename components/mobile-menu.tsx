"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import MenuLinks, { LanguageSwitch } from "./menu-links";
import type { Locale } from "@/data/navigation";
import { profile } from "@/data/profile";

export default function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const menuLabel = locale === "en" ? (open ? "Close menu" : "Open menu") : (open ? "Zamknij menu" : "Otwórz menu");
  return (
    <div>
      <div className="flex items-center gap-3 px-4 py-2.5">
        <p className="mr-auto min-w-0 text-sm font-bold sm:text-base">{profile.name}</p>
        <LanguageSwitch locale={locale} />
        <button ref={toggle} type="button" aria-label={menuLabel} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15 text-custom-addition hover:bg-white/10">
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="border-t border-white/10 px-4 py-2">
        <MenuLinks locale={locale} onNavigate={() => {
          setOpen(false);
          toggle.current?.focus();
        }} />
      </div>
    </div>
  );
}
