"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Experience } from "@/data/experience";
import type { Locale } from "@/data/navigation";

const kind = {
  work: { en: "Employment", pl: "Praca" },
  freelance: { en: "Freelance", pl: "Zlecenie" },
  education: { en: "Education", pl: "Edukacja" },
};

export default function ExperienceTimeline({ entries, locale }: { entries: Experience[]; locale: Locale }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative mx-auto max-w-4xl space-y-5 border-l border-custom-addition/30 pl-5 md:pl-8">
      {entries.map((item) => (
        <motion.li key={item.id} initial={false} whileInView={reduce ? undefined : { y: [5, 0] }} viewport={{ once: true }} className="relative rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-custom-addition/40">
          <span aria-hidden className={`absolute top-6 -left-[1.64rem] size-3 rounded-full ring-4 ring-custom-main md:-left-[2.4rem] ${item.type === "freelance" ? "bg-amber-400" : item.type === "education" ? "bg-gray-400" : "bg-custom-addition"}`} />
          <details className="group px-4 py-4 sm:px-6" open={item.id === "giewont" || undefined}>
            <summary className="cursor-pointer rounded text-custom-addition">
              <h3 className="ml-1 inline text-lg font-bold text-white">{item.role[locale]}</h3>
              <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-300">
                <span>{item.organization}</span>
                <span className="font-mono text-xs text-gray-400">{item.period[locale]}</span>
                <span className="text-xs text-custom-addition">{kind[item.type][locale]}</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">{item.description[locale]}</p>
            {item.technologies.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.technologies.map((technology) => <li key={technology} className="rounded border border-white/10 bg-black/20 px-2 py-1 text-xs text-gray-300">{technology}</li>)}
              </ul>
            )}
            {item.url && <a className="mt-3 inline-block rounded text-sm text-custom-addition underline underline-offset-4" href={item.url}>Giewont Chemia</a>}
          </details>
        </motion.li>
      ))}
    </ol>
  );
}
