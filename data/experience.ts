import type { Localized } from "./navigation";
import { profile, publicProjects } from "./profile";

export interface Experience {
  id: string;
  period: Localized;
  role: Localized;
  organization: string;
  type: "work" | "freelance" | "education";
  description: Localized;
  technologies: string[];
  url?: string;
}

export const experience: Experience[] = [
  {
    id: "giewont",
    period: { en: "February 2026 – Present", pl: "Luty 2026 – obecnie" },
    role: profile.role,
    organization: "Giewont HG",
    type: "work",
    description: {
      en: "I independently maintain IT infrastructure across a group of companies, supporting over 60 users. I administer Windows Server, Active Directory, RDS, virtualization, networks, backups and Microsoft 365. I automate tasks with PowerShell and SQL, built a commercial website and contributed to selected parts of an internal work tracking interface.",
      pl: "Samodzielnie utrzymuję infrastrukturę IT grupy spółek i wspieram ponad 60 użytkowników. Administruję Windows Server, Active Directory, RDS, wirtualizacją, sieciami, kopiami zapasowymi i Microsoft 365. Automatyzuję zadania za pomocą PowerShella i SQL, stworzyłem stronę komercyjną i współtworzyłem wybrane elementy interfejsu do ewidencji pracy.",
    },
    technologies: ["Windows Server", "Active Directory", "Linux", "RDS", "Microsoft 365", "Hyper-V", "Proxmox", "MikroTik", "UniFi", "FortiGate", "VPN", "VLAN", "RADIUS", "PowerShell", "Microsoft SQL Server", "Veeam", "ESET", "Action1", "React", "Next.js", "TypeScript"],
    url: publicProjects.chemistry,
  },
  {
    id: "betside",
    period: { en: "July 2025", pl: "Lipiec 2025" },
    role: { en: "Freelance IT Project", pl: "Projekt IT na zlecenie" },
    organization: "Betside.pl",
    type: "freelance",
    description: {
      en: "Migrated a web platform and associated services to new server infrastructure, reconfigured the environment and verified service operation after the move.",
      pl: "Przeniosłem platformę internetową i powiązane usługi na nową infrastrukturę serwerową, skonfigurowałem środowisko i zweryfikowałem działanie usług po migracji.",
    },
    technologies: ["Linux", "DNS"],
  },
  {
    id: "laskopol",
    period: { en: "October 2024 – March 2026", pl: "Październik 2024 – marzec 2026" },
    role: { en: "IT Specialist", pl: "Specjalista IT" },
    organization: "Laskopol",
    type: "work",
    description: {
      en: "Maintained Windows and Linux environments, networks and NAS storage. Developed internal web tools and reports using SQL data sources. Used multithreaded processing to shorten report generation and automated recurring administrative tasks.",
      pl: "Utrzymywałem środowiska Windows i Linux, sieci oraz pamięć masową NAS. Tworzyłem wewnętrzne narzędzia webowe i raporty oparte na danych SQL. Wykorzystałem przetwarzanie wielowątkowe do skrócenia czasu generowania raportów i automatyzowałem powtarzalne zadania administracyjne.",
    },
    technologies: ["Windows Server", "Linux", "React", "Next.js", "JavaScript", "SQL", "Microsoft SQL Server", "NAS", "Comarch ERP Optima", "PC-Market"],
  },
  {
    id: "ans",
    period: { en: "October 2024 – Present", pl: "Październik 2024 – obecnie" },
    role: { en: "Applied Computer Science", pl: "Informatyka stosowana" },
    organization: "Akademia Nauk Stosowanych w Nowym Sączu",
    type: "education",
    description: {
      en: "Part-time engineering degree studies in progress.",
      pl: "Studia inżynierskie w trybie niestacjonarnym, w trakcie.",
    },
    technologies: [],
  },
  {
    id: "gm",
    period: { en: "May 2024 – October 2024", pl: "Maj 2024 – październik 2024" },
    role: { en: "IT Intern", pl: "Stażysta IT" },
    organization: "GM PROJEKT",
    type: "work",
    description: {
      en: "Provided technical support and helped troubleshoot hardware, software and network issues. Contributed to web interfaces, JavaScript tools and technical documentation.",
      pl: "Udzielałem wsparcia technicznego i pomagałem w diagnozowaniu problemów sprzętowych, programowych i sieciowych. Współtworzyłem interfejsy webowe, narzędzia w JavaScript i dokumentację techniczną.",
    },
    technologies: ["React", "JavaScript", "Next.js", "Tailwind CSS"],
  },
  {
    id: "technikum",
    period: { en: "September 2019 – May 2024", pl: "Wrzesień 2019 – maj 2024" },
    role: { en: "IT Technician", pl: "Technik informatyk" },
    organization: "Technikum",
    type: "education",
    description: {
      en: "Vocational qualifications in IT.",
      pl: "Kwalifikacje zawodowe w zawodzie technik informatyk.",
    },
    technologies: ["INF.02", "INF.03"],
  },
];
