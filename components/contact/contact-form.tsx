"use client";

import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import type { Locale } from "@/data/navigation";
import { profile } from "@/data/profile";

const endpoint = "https://formspree.io/f/mvzpwwvw";
const fields = ["name", "email", "subject", "message"] as const;
const labels = {
  en: { name: "Name", email: "Email", subject: "Subject", message: "Message", send: "Send message", sending: "Sending…", success: "Message sent. Thank you!", error: "The message could not be sent. Please try again or email me directly." },
  pl: { name: "Imię", email: "E-mail", subject: "Temat", message: "Wiadomość", send: "Wyślij wiadomość", sending: "Wysyłanie…", success: "Wiadomość wysłana. Dziękuję!", error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na mój e-mail." },
};
const inputStyle = "mt-2 block w-full min-w-0 rounded-lg border border-white/20 bg-black/30 px-3 py-2.5 text-white";

export function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const pending = useRef(false);
  const copy = labels[locale];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const honeypot = data.get("_gotcha");
    if (honeypot) return;
    for (const field of fields) {
      const fieldValue = String(data.get(field) ?? "").trim();
      if (!fieldValue) {
        const control = form.elements.namedItem(field);
        if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
          control.value = "";
          control.reportValidity();
        }
        return;
      }
      data.set(field, fieldValue);
    }

    pending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form action={endpoint} method="POST" onSubmit={submit} aria-busy={status === "sending"} className="space-y-5 rounded-xl border border-white/10 bg-black/20 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">{copy.name}<input className={inputStyle} name="name" autoComplete="name" maxLength={120} required /></label>
        <label className="text-sm font-medium">{copy.email}<input className={inputStyle} name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label className="block text-sm font-medium">{copy.subject}<input className={inputStyle} name="subject" maxLength={150} required /></label>
      <label className="block text-sm font-medium">{copy.message}<textarea className={inputStyle} name="message" rows={6} maxLength={6000} required /></label>
      <div hidden><input name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-custom-addition px-4 py-2 text-sm font-bold text-custom-main transition hover:bg-white disabled:cursor-wait disabled:opacity-70">
        <Send size={17} aria-hidden /> {status === "sending" ? copy.sending : copy.send}
      </button>
      <p aria-live="polite" className={`text-sm empty:m-0 ${status === "error" ? "text-red-300" : "text-custom-addition"}`}>
        {status === "success" && copy.success}
        {status === "error" && <>{copy.error} <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></>}
      </p>
    </form>
  );
}
