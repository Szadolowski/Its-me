import { Code2, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { DetailCard, TechTags } from "@/components/detail-card";
import type { Locale } from "@/data/navigation";
import { projectCategories, projects, projectSections } from "@/data/projects";

export function ProjectCard({ project, locale }: { project: (typeof projects)[number]; locale: Locale }) {
  const en = locale === "en";
  const categories = project.categories.map((category) => projectCategories[category][locale]);
  return (
    <DetailCard
      title={project.title[locale]}
      summary={project.summary[locale]}
      eyebrow={`${categories[0]} · ${project.status[locale]}`}
      action={en ? "View case study" : "Zobacz opis projektu"}
      icon={<Code2 size={22} />}
      preview={project.screenshot && (
        <Image
          src={project.screenshot.image}
          alt=""
          sizes="(min-width: 1920px) 370px, (min-width: 1536px) 350px, (min-width: 1024px) 450px, (min-width: 640px) 46vw, 90vw"
          className="mb-4 h-auto w-full rounded-md border border-white/10"
        />
      )}
      tags={project.technologies}
      featured={project.featured}
      locale={locale}
    >
      <p className="font-mono text-xs text-custom-addition">{categories.join(" · ")} · {project.status[locale]}</p>
      {project.screenshot && (
        <figure>
          <Image
            src={project.screenshot.image}
            alt={project.screenshot.alt[locale]}
            sizes="(min-width: 800px) 720px, 85vw"
            className="h-auto w-full rounded-lg border border-white/10"
          />
          <figcaption className="mt-2 text-sm text-gray-300">
            {en ? "Screenshot of the public homepage" : "Zrzut publicznej strony głównej"}
          </figcaption>
        </figure>
      )}
      <section>
        <h3 className="mb-2 font-semibold">{en ? "Overview" : "Opis projektu"}</h3>
        <p className="leading-relaxed text-gray-300">{project.summary[locale]}</p>
      </section>
      {Object.entries(project.details).map(([id, content]) => {
        const lines = content[locale];
        return (
          <section key={id}>
            <h3 className="mb-2 font-semibold">{projectSections[id as keyof typeof projectSections][locale]}</h3>
            {lines.length === 1
              ? <p className="leading-relaxed text-gray-300">{lines[0]}</p>
              : <ul className="list-disc space-y-1 pl-5 text-gray-300">{lines.map((line) => <li key={line}>{line}</li>)}</ul>}
          </section>
        );
      })}
      {project.technologies.length > 0 && <section>
        <h3 className="mb-2 font-semibold">{en ? "Technologies" : "Technologie"}</h3>
        <TechTags tags={project.technologies} />
      </section>}
      {(project.liveUrl || project.githubUrl) && <div className="flex flex-wrap gap-3">
        {project.liveUrl && <a className="inline-flex items-center gap-2 rounded-md bg-custom-addition px-4 py-2.5 text-sm font-semibold text-custom-main" href={project.liveUrl} target="_blank" rel="noreferrer">
          <ExternalLink size={17} aria-hidden /> {en ? "Live website" : "Strona projektu"}
        </a>}
        {project.githubUrl && <a className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold" href={project.githubUrl} target="_blank" rel="noreferrer">
          <Github size={17} aria-hidden /> {en ? "Source code" : "Kod źródłowy"}
        </a>}
      </div>}
    </DetailCard>
  );
}
