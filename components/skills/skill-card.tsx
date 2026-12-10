import { Boxes, Code2, Database, Network, Server, ShieldCheck, Terminal, Waypoints } from "lucide-react";
import { DetailCard, TechTags } from "@/components/detail-card";
import type { Locale } from "@/data/navigation";
import type { skills } from "@/data/skills";

const icons = {
  frontend: Code2,
  backend: Waypoints,
  database: Database,
  systems: Server,
  backup: Boxes,
  network: Network,
  automation: Terminal,
  business: ShieldCheck,
};

export function SkillCard({ skill, locale }: { skill: (typeof skills)[number]; locale: Locale }) {
  const Icon = icons[skill.id];
  const en = locale === "en";
  return (
    <DetailCard title={skill.title[locale]} summary={skill.description[locale]} eyebrow="" action={en ? "View technologies" : "Zobacz technologie"} icon={<Icon size={22} />} locale={locale} tags={skill.technologies}>
      <p className="leading-relaxed text-gray-300">{skill.description[locale]}</p>
      <section>
        <h3 className="mb-2 font-semibold">{en ? "Technologies" : "Technologie"}</h3>
        <TechTags tags={skill.technologies} />
      </section>
      {skill.notes && <ul className="list-disc space-y-1 pl-5 text-sm text-gray-300">
        {skill.notes[locale].map((note) => <li key={note}>{note}</li>)}
      </ul>}
    </DetailCard>
  );
}
