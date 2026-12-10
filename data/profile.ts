export const profile = {
  name: "Rafał Curzydło",
  role: { en: "IT Systems Administrator", pl: "Administrator systemów IT" },
  focus: {
    en: ["Infrastructure", "Development", "Automation"],
    pl: ["Infrastruktura", "Programowanie", "Automatyzacja"],
  },
  location: { en: "Małopolska, Poland", pl: "Małopolska, Polska" },
  url: "https://itsmerafal.netlify.app",
  github: "https://github.com/Szadolowski",
  linkedin: "https://www.linkedin.com/in/rafalcurzydlo/",
  email: "rafalcurzydlo.biz@gmail.com",
} as const;

export const publicProjects = {
  chemistry: "https://giewont-chemia.pl",
  portfolio: `${profile.github}/Its-me`,
  workflow: `${profile.github}/WorkFlow`,
  farmDebt: `${profile.github}/FS25_FarmDebtManager`,
  fileMonitor: `${profile.github}/monitoring_app`,
} as const;
