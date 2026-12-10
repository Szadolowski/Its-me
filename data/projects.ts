import type { StaticImageData } from "next/image";
import giewontScreenshot from "@/public/assets/giewont-chemia.webp";
import type { Localized } from "./navigation";
import { publicProjects, profile } from "./profile";

export const projectCategories = {
  commercial: { en: "Commercial projects", pl: "Projekty komercyjne" },
  academic: { en: "Academic projects", pl: "Projekty uczelniane" },
  personal: { en: "Personal projects", pl: "Projekty własne" },
  infrastructure: { en: "Infrastructure & automation", pl: "Infrastruktura i automatyzacja" },
} satisfies Record<string, Localized>;

export type ProjectCategory = keyof typeof projectCategories;
type Section = "purpose" | "contribution" | "implementation" | "architecture";

interface Project {
  id: string;
  title: Localized;
  categories: ProjectCategory[];
  status: Localized;
  summary: Localized;
  technologies: string[];
  featured?: boolean;
  details: Partial<Record<Section, Localized<string[]>>>;
  screenshot?: { image: StaticImageData; alt: Localized };
  githubUrl?: string;
  liveUrl?: string;
}

export const projectSections: Record<Section, Localized> = {
  purpose: { en: "Purpose", pl: "Cel" },
  contribution: { en: "My contribution", pl: "Mój wkład" },
  implementation: { en: "Technical implementation", pl: "Realizacja techniczna" },
  architecture: { en: "Architecture", pl: "Architektura" },
};

export const projects: Project[] = [
  {
    id: "giewont-chemia",
    title: { en: "Giewont Chemia", pl: "Giewont Chemia" },
    categories: ["commercial"],
    status: { en: "Production", pl: "Produkcyjny" },
    summary: {
      en: "Commercial website presenting the company's industrial product offering.",
      pl: "Komercyjna strona internetowa prezentująca ofertę produktów przemysłowych firmy.",
    },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
    screenshot: {
      image: giewontScreenshot,
      alt: {
        en: "Public Giewont Chemia homepage with its main navigation and industrial cleaning offer against a mountain backdrop.",
        pl: "Publiczna strona główna Giewont Chemia z menu i ofertą środków czystości dla przemysłu na tle gór.",
      },
    },
    details: {
      purpose: { en: ["Present the product offering on a public company website."], pl: ["Udostępnić ofertę produktową na publicznej stronie firmy."] },
      contribution: { en: ["Developed and deployed the website."], pl: ["Stworzyłem i wdrożyłem stronę."] },
      implementation: { en: ["Built a responsive website with Next.js, TypeScript and Tailwind CSS."], pl: ["Zbudowałem responsywną stronę w Next.js, TypeScript i Tailwind CSS."] },
    },
    liveUrl: publicProjects.chemistry,
  },
  {
    id: "internal-reporting",
    title: { en: "Internal Reporting System", pl: "Wewnętrzny system raportowania" },
    categories: ["commercial", "infrastructure"],
    status: { en: "Internal application", pl: "Aplikacja wewnętrzna" },
    summary: {
      en: "An internal tool for aggregating data, presenting results and automating report generation.",
      pl: "Wewnętrzne narzędzie do agregacji danych, prezentacji wyników i automatycznego generowania raportów.",
    },
    technologies: ["SQL", "React", "Next.js", "JavaScript"],
    featured: true,
    details: {
      contribution: { en: ["Built internal reporting tools backed by SQL data sources."], pl: ["Stworzyłem wewnętrzne narzędzia raportowe korzystające ze źródeł danych SQL."] },
      implementation: {
        en: ["Introduced multithreaded processing to shorten report generation."],
        pl: ["Wprowadziłem przetwarzanie wielowątkowe, by skrócić czas generowania raportów."],
      },
    },
  },
  {
    id: "workflow",
    title: { en: "WorkFlow", pl: "WorkFlow" },
    categories: ["academic"],
    status: { en: "Completed academic project", pl: "Ukończony projekt uczelniany" },
    summary: {
      en: "A full-stack academic project for managing employees, work time and business documents.",
      pl: "Uczelniany projekt full stack do zarządzania pracownikami, czasem pracy i dokumentacją biznesową.",
    },
    technologies: ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker Compose", "Nginx", "MinIO"],
    featured: true,
    details: {
      implementation: {
        en: ["The system includes employee and facility management, work time tracking, contracts, certifications and payroll-related functionality.", "Authentication and role-based access control protect the application. The REST API is documented with OpenAPI."],
        pl: ["System obejmuje zarządzanie pracownikami i obiektami, ewidencję czasu pracy, umowy, certyfikaty i funkcje powiązane z wynagrodzeniami.", "Aplikacja korzysta z uwierzytelniania i uprawnień opartych na rolach. REST API udokumentowano w OpenAPI."],
      },
      architecture: {
        en: ["Next.js frontend and NestJS REST API", "PostgreSQL with Prisma ORM and MinIO object storage", "Nginx reverse proxy and Docker Compose"],
        pl: ["Frontend w Next.js i REST API w NestJS", "PostgreSQL z Prisma ORM i obiektowa przestrzeń danych MinIO", "Reverse proxy Nginx i Docker Compose"],
      },
    },
    githubUrl: publicProjects.workflow,
  },
  {
    id: "internal-work-tracking",
    title: { en: "Internal Work Tracking", pl: "Wewnętrzna ewidencja pracy" },
    categories: ["commercial"],
    status: { en: "Internal application", pl: "Aplikacja wewnętrzna" },
    summary: {
      en: "An internal tool for tracking work activity.",
      pl: "Wewnętrzne narzędzie do ewidencjonowania pracy.",
    },
    technologies: [],
    details: {
      contribution: {
        en: ["Contributed to selected parts of the visual layer and user interface."],
        pl: ["Współtworzyłem wybrane elementy warstwy wizualnej i interfejsu użytkownika."],
      },
    },
  },
  {
    id: "its-me",
    title: { en: "Its-me", pl: "Its-me" },
    categories: ["personal"],
    status: { en: "Production", pl: "Produkcyjny" },
    summary: {
      en: "A personal portfolio presenting professional experience, skills and selected projects.",
      pl: "Portfolio prezentujące doświadczenie zawodowe, kompetencje i wybrane projekty.",
    },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    details: {
      implementation: {
        en: ["Responsive layout, animated terminal, experience timeline, project case studies and contact form."],
        pl: ["Responsywny układ, animowany terminal, oś doświadczenia, opisy projektów i formularz kontaktowy."],
      },
    },
    githubUrl: publicProjects.portfolio,
    liveUrl: profile.url,
  },
  {
    id: "farm-debt-manager",
    title: { en: "Farm Debt Manager", pl: "Farm Debt Manager" },
    categories: ["personal"],
    status: { en: "Alpha", pl: "Alfa" },
    summary: {
      en: "A Farming Simulator 25 mod for loans, leasing and financial calculations.",
      pl: "Modyfikacja do Farming Simulator 25 obejmująca pożyczki, leasing i obliczenia finansowe.",
    },
    technologies: ["Lua", "XML", "GitHub Actions"],
    details: {
      implementation: {
        en: ["Persists financial state and synchronizes it in multiplayer. GitHub Actions automates release packaging."],
        pl: ["Zapisuje stan finansów i synchronizuje go w trybie wieloosobowym. GitHub Actions automatyzuje pakowanie wydań."],
      },
    },
    githubUrl: publicProjects.farmDebt,
  },
  {
    id: "betside",
    title: { en: "Betside Infrastructure Migration", pl: "Migracja infrastruktury Betside" },
    categories: ["infrastructure", "commercial"],
    status: { en: "Completed · July 2025", pl: "Ukończony · lipiec 2025" },
    summary: {
      en: "Migration of a web platform and associated services to new server infrastructure.",
      pl: "Migracja platformy internetowej i powiązanych usług na nową infrastrukturę serwerową.",
    },
    technologies: ["Linux", "DNS"],
    details: {
      contribution: {
        en: ["Moved the services, reconfigured the hosting environment and verified service operation after migration."],
        pl: ["Przeniosłem usługi, skonfigurowałem środowisko hostingowe i zweryfikowałem działanie usług po migracji."],
      },
    },
  },
];
