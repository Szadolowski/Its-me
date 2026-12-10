import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { AboutTypeWriter } from "@/components/type-writer";
import ExperienceTimeline from "@/components/experience-timeline";
import { ProjectCard } from "@/components/projects/project-card";
import { SkillCard } from "@/components/skills/skill-card";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactForm } from "@/components/contact/contact-form";
import { experience } from "@/data/experience";
import { navigation, pageHref, type Locale, type PageId } from "@/data/navigation";
import { about, home } from "@/data/pages";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const commands = ["git status", "npm run build", "docker compose ps", "systemctl status nginx"] as const;
const primaryButton = "inline-flex min-h-11 items-center gap-2 rounded-lg bg-custom-addition px-4 py-2.5 text-sm font-bold text-custom-main transition hover:bg-white";
const secondaryButton = "inline-flex min-h-11 items-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-custom-addition hover:text-custom-addition";
const grid = "grid gap-4 sm:grid-cols-2 2xl:grid-cols-3";

function Intro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-9 max-w-3xl">
      <h1 className="text-4xl font-black tracking-tight text-custom-addition md:text-5xl">{title}</h1>
      {children && <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">{children}</p>}
    </header>
  );
}

function TerminalWindow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-[#0c0c0c] font-mono shadow-2xl shadow-custom-addition/10">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-4 py-3 text-xs text-gray-300">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-custom-addition" />
        </span>
        {label}
      </figcaption>
      <div className="space-y-4 p-5 text-sm leading-relaxed sm:p-6">{children}</div>
    </figure>
  );
}

function Home({ locale }: { locale: Locale }) {
  const copy = home[locale];
  return (
    <section className="grid items-center gap-10 py-8 lg:min-h-[72dvh] xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h1 className="text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.05] font-black tracking-tight text-custom-addition">
          {copy.headline[0]} <span className="block text-white">{copy.headline[1]}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg font-semibold leading-relaxed text-gray-100 sm:text-xl">{copy.subtitle}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-gray-300">{copy.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={pageHref(locale, "projects")} className={primaryButton}>{copy.projects}<ArrowRight size={17} aria-hidden /></Link>
          <Link href={pageHref(locale, "about_me")} className={secondaryButton}>{navigation[1].label[locale]}</Link>
          <Link href={pageHref(locale, "contact")} className={secondaryButton}>{navigation[4].label[locale]}</Link>
        </div>
        <dl className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5">
          <div className="flex flex-col-reverse gap-1"><dt className="text-xs text-gray-300">{copy.supported}</dt><dd className="font-mono text-lg font-semibold text-custom-addition">60+</dd></div>
          <div className="flex flex-col-reverse gap-1"><dt className="text-xs text-gray-300">{copy.rds}</dt><dd className="font-mono text-lg font-semibold text-custom-addition">50+</dd></div>
        </dl>
      </div>
      <div className="min-w-0 xl:motion-safe:animate-[float_6s_ease-in-out_infinite]">
        <TerminalWindow label={copy.terminal}>
          <div>
            <p><span className="text-custom-addition">$</span> whoami</p>
            <p className="text-gray-300">{profile.role[locale]}</p>
          </div>
          <div className="min-h-12" aria-hidden><span className="mr-2 text-custom-addition">$</span><AboutTypeWriter texts={commands} /></div>
        </TerminalWindow>
      </div>
    </section>
  );
}

function About({ locale }: { locale: Locale }) {
  const copy = about[locale];
  return (
    <>
      <Intro title={navigation[1].label[locale]}>{copy.intro}</Intro>
      <div className="mb-12 grid items-start gap-8 xl:grid-cols-2">
        <div className="space-y-4 leading-relaxed text-gray-300">
          {copy.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <TerminalWindow label={copy.terminal}>
          {["git status", "docker compose ps"].map((command, index) => (
            <div key={command}><p><span className="text-custom-addition">$</span> {command}</p><p className="text-gray-300">{copy.commands[index]}</p></div>
          ))}
        </TerminalWindow>
      </div>
      <section>
        <h2 className="mb-6 text-2xl font-bold text-custom-addition">{copy.experience}</h2>
        <ExperienceTimeline entries={experience} locale={locale} />
      </section>
      <section className="mt-12 border-t border-white/10 pt-8">
        <h2 className="mb-4 text-2xl font-bold text-custom-addition">{copy.tools}</h2>
        <ul className="mb-6 flex flex-wrap gap-2">
          {["Windows Server", "Active Directory", "PowerShell", "React", "Next.js", "SQL Server", "Docker", "Proxmox"].map((tool) => <li key={tool} className="rounded border border-white/15 px-3 py-2 text-sm text-gray-300">{tool}</li>)}
        </ul>
        <Link href={pageHref(locale, "skills")} className={secondaryButton}>{copy.viewSkills}</Link>
      </section>
    </>
  );
}

function Projects({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  return (
    <>
      <Intro title={navigation[3].label[locale]}>{en ? "Selected work in software development, infrastructure and automation." : "Wybrane realizacje z zakresu tworzenia oprogramowania, infrastruktury i automatyzacji."}</Intro>
      <section className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-custom-addition"><Terminal size={20} aria-hidden />{en ? "Featured projects" : "Wyróżnione projekty"}</h2>
        <div className={grid}>{featured.map((project) => <ProjectCard key={project.id} project={project} locale={locale} />)}</div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-bold text-custom-addition">{en ? "Other projects" : "Pozostałe projekty"}</h2>
        <div className={grid}>{others.map((project) => <ProjectCard key={project.id} project={project} locale={locale} />)}</div>
      </section>
    </>
  );
}

function Skills({ locale }: { locale: Locale }) {
  return (
    <>
      <Intro title={navigation[2].label[locale]}>{locale === "en" ? "Tools I use to maintain IT systems, build applications and automate routine work." : "Narzędzia, których używam do utrzymania systemów IT, tworzenia aplikacji i automatyzacji zadań."}</Intro>
      <div className={grid}>{skills.map((skill) => <SkillCard key={skill.id} skill={skill} locale={locale} />)}</div>
    </>
  );
}

function Contact({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <Intro title={en ? "Get in touch." : "Porozmawiajmy."}>{en ? "Interested in discussing infrastructure, software development or professional opportunities?" : "Chcesz porozmawiać o infrastrukturze, tworzeniu oprogramowania lub współpracy zawodowej?"}</Intro>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <ContactInfo locale={locale} />
        <ContactForm locale={locale} />
      </div>
    </>
  );
}

const pages = { "": Home, about_me: About, skills: Skills, projects: Projects, contact: Contact };

export default function PortfolioPage({ locale, id }: { locale: Locale; id: PageId }) {
  const Page = pages[id];
  return <Page locale={locale} />;
}
