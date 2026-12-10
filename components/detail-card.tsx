"use client";

import { useId, useRef, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Locale } from "@/data/navigation";

interface DetailCardProps {
  title: string;
  summary: string;
  eyebrow: string;
  action: string;
  icon: ReactNode;
  preview?: ReactNode;
  locale: Locale;
  tags?: string[];
  featured?: boolean;
  children: ReactNode;
}

export function DetailCard({ title, summary, eyebrow, action, icon, preview, locale, tags = [], featured, children }: DetailCardProps) {
  const panel = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  return (
    <article className="min-w-0">
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          panel.current?.showModal();
          closeButton.current?.focus();
        }}
        className={`group flex h-full w-full flex-col rounded-xl border p-5 text-left transition hover:-translate-y-0.5 hover:border-custom-addition/60 hover:shadow-lg motion-reduce:transform-none sm:p-6 ${featured ? "border-custom-addition/30 bg-linear-to-br from-white/8 to-black/35" : "border-white/10 bg-white/5"}`}
      >
        <span className="mb-4 flex w-full flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg border border-custom-addition/20 bg-custom-addition/10 p-2.5 text-custom-addition" aria-hidden>{icon}</span>
          <span className="font-mono text-xs text-gray-300">{eyebrow}</span>
        </span>
        {preview}
        <span className="text-xl font-bold text-white group-hover:text-custom-addition">{title}</span>
        <span className="mt-2 text-sm leading-relaxed text-gray-300">{summary}</span>
        {tags.length > 0 && <span className="mt-4 flex flex-wrap gap-1.5">
          {tags.slice(0, 4).map((tag) => <span key={tag} className="rounded border border-white/10 bg-black/20 px-2 py-1 text-xs text-gray-300">{tag}</span>)}
        </span>}
        <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium text-custom-addition">{action} <ArrowUpRight size={16} aria-hidden /></span>
      </button>
      <dialog
        ref={panel}
        aria-labelledby={titleId}
        aria-modal="true"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) panel.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const elements = [...event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")];
          const first = elements[0];
          const last = elements.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-xl border border-custom-addition/35 bg-[#0f0f0f] text-white shadow-2xl"
      >
        <div className="flex max-h-[84dvh] flex-col">
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-white/5 p-4 sm:px-6">
            <h2 id={titleId} className="min-w-0 text-xl font-bold wrap-break-word sm:text-2xl">{title}</h2>
            <button type="button" ref={closeButton} onClick={() => panel.current?.close()} aria-label={locale === "en" ? "Close details" : "Zamknij szczegóły"} className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15 text-gray-300 hover:bg-white/10 hover:text-white">
              <X aria-hidden />
            </button>
          </header>
          <div className="min-h-0 space-y-5 overflow-y-auto overscroll-contain p-4 sm:p-6">{children}</div>
        </div>
      </dialog>
    </article>
  );
}

export function TechTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => <li key={tag} className="rounded border border-white/10 bg-white/5 px-2 py-1 text-xs text-gray-300">{tag}</li>)}
    </ul>
  );
}
