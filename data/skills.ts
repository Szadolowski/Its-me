import type { Localized } from "./navigation";

interface SkillGroup {
  id: "frontend" | "backend" | "database" | "systems" | "backup" | "network" | "automation" | "business";
  title: Localized;
  description: Localized;
  technologies: string[];
  notes?: Localized<string[]>;
}

export const skills: SkillGroup[] = [
  {
    id: "systems",
    title: { en: "Systems Administration", pl: "Administracja systemami" },
    description: {
      en: "I administer business IT environments, user accounts, access permissions and remote desktop services.",
      pl: "Administruję firmowymi środowiskami IT, kontami użytkowników, uprawnieniami i usługami pulpitu zdalnego.",
    },
    technologies: ["Windows Server", "Linux", "Active Directory", "GPO", "RDS", "Microsoft 365", "NTFS", "Windows", "macOS"],
    notes: { en: ["macOS · Basic familiarity"], pl: ["macOS · podstawowa znajomość"] },
  },
  {
    id: "backup",
    title: { en: "Virtualization & Backup", pl: "Wirtualizacja i kopie zapasowe" },
    description: {
      en: "I maintain virtualized environments, storage and backup systems.",
      pl: "Utrzymuję środowiska wirtualne, pamięć masową oraz systemy kopii zapasowych.",
    },
    technologies: ["Proxmox", "Hyper-V", "Veeam", "NAS"],
  },
  {
    id: "network",
    title: { en: "Networking", pl: "Sieci komputerowe" },
    description: {
      en: "I configure and maintain business networks, including segmentation and remote access.",
      pl: "Konfiguruję i utrzymuję sieci firmowe, w tym segmentację i dostęp zdalny.",
    },
    technologies: ["MikroTik", "UniFi", "Cisco", "FortiGate", "TCP/IP", "DNS", "DHCP", "VLAN", "VPN", "RADIUS"],
    notes: {
      en: ["Routing and firewall configuration"],
      pl: ["Routing i konfiguracja zapór sieciowych"],
    },
  },
  {
    id: "frontend",
    title: { en: "Frontend Development", pl: "Rozwój frontendu" },
    description: {
      en: "I build commercial websites, internal business interfaces and reusable components for responsive web applications.",
      pl: "Tworzę strony komercyjne, wewnętrzne interfejsy biznesowe i komponenty wielokrotnego użytku do aplikacji responsywnych.",
    },
    technologies: ["HTML5", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Motion"],
  },
  {
    id: "backend",
    title: { en: "Backend & Application Development", pl: "Backend i rozwój aplikacji" },
    description: {
      en: "I work with APIs, application data models, server-side logic and database integration.",
      pl: "Pracuję z API, modelami danych, logiką po stronie serwera i integracją baz danych.",
    },
    technologies: ["Node.js", "NestJS", "REST API", "Prisma ORM"],
    notes: {
      en: ["NestJS · Academic project experience", "Authentication fundamentals"],
      pl: ["NestJS · doświadczenie w projekcie uczelnianym", "Podstawy uwierzytelniania"],
    },
  },
  {
    id: "database",
    title: { en: "Databases", pl: "Bazy danych" },
    description: {
      en: "I write SQL queries for business reports and data aggregation, and work with relational application data.",
      pl: "Piszę zapytania SQL do raportów i agregacji danych oraz pracuję z relacyjnymi danymi aplikacji.",
    },
    technologies: ["Microsoft SQL Server", "PostgreSQL", "SQL", "Prisma ORM"],
    notes: {
      en: ["PostgreSQL and Prisma ORM · Academic project experience"],
      pl: ["PostgreSQL i Prisma ORM · doświadczenie w projekcie uczelnianym"],
    },
  },
  {
    id: "automation",
    title: { en: "DevOps & Automation", pl: "DevOps i automatyzacja" },
    description: {
      en: "I work with containerized environments and use scripts to automate administrative and business tasks.",
      pl: "Pracuję ze środowiskami kontenerowymi i automatyzuję skryptami zadania administracyjne i biznesowe.",
    },
    technologies: ["Docker", "Docker Compose", "Nginx", "Git", "GitHub", "PowerShell", "Bash", "Grafana"],
    notes: { en: ["CI/CD fundamentals"], pl: ["Podstawy CI/CD"] },
  },
  {
    id: "business",
    title: { en: "Business IT & Security", pl: "Systemy biznesowe i bezpieczeństwo IT" },
    description: {
      en: "I support business applications, user workstations and endpoint protection.",
      pl: "Wspieram użytkowników, aplikacje biznesowe i ochronę stacji roboczych.",
    },
    technologies: ["Action1", "ESET", "Comarch ERP Optima", "Crystal Reports", "sPrint"],
  },
];
