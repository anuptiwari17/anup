import type { Experience } from "@/types/experiences";

export const EXPERIENCES = [
  {
    category: "FinTech",
    experienceDescription: ["Joining HSBC as a summer intern in 2027."],
    experienceLinks: { website: "https://www.hsbc.com" },
    experienceOrg: {
      link: "https://www.hsbc.com",
      name: "HSBC",
      websiteDisplayName: "hsbc.com",
    },
    experienceStatus: {
      endAt: "",
      startAt: "Summer, 2027",
    },
    experienceTech: [],
    experienceTitle: "Incoming Summer Intern",
    orgDescription: "Incoming summer intern for 2027.",
    slug: "hsbc",
  },
  {
    category: "EdTech & Analytics",
    experienceDescription: [
      "Architected and built the entire backend of Biglyp ERP, a multi-tenant Education ERP on Cloudflare Workers, powering its Next.js web platform.",
      "Engineered a layered Hono, Drizzle, and D1/R2/KV backend from scratch with strict tenant isolation and generated OpenAPI TypeScript contracts.",
      "Built auth and dynamic RBAC with refresh-token rotation, session revocation, module-scoped permissions, and multi-role context switching.",
      "Designed an adapter-based HR webhook sync engine with AES-256-GCM encrypted secrets, HMAC-SHA256 verification, replay/idempotency guards, and atomic exit revocation.",
      "Shipped core school modules (admissions, attendance, exams, homework, timetables, helpdesk), automated unit and local D1/R2/KV integration tests, and Cloudflare CI/CD via OpenNext.",
    ],
    experienceLinks: { website: "https://erp.biglyp.com" },
    experienceOrg: {
      link: "https://erp.biglyp.com",
      name: "Biglyp",
      websiteDisplayName: "erp.biglyp.com",
    },
    experienceStatus: {
      endAt: "Present",
      startAt: "Dec, 2026",
    },
    experienceTech: [
      "Cloudflare Workers",
      "Hono",
      "Drizzle ORM",
      "D1 / R2 / KV",
      "TypeScript",
      "Next.js",
      "OpenNext",
      "Vitest",
    ],
    experienceTitle: "Associate Full-Stack Developer Intern",
    orgDescription:
      "Biglyp builds education products spanning ERPs for schools, colleges, and institutes, student mental well-being, and fee financing.",
    slug: "biglyp",
  },
  {
    category: "EdTech & Analytics",
    experienceDescription: [
      "Built a full multi-tenant assessment platform for schools, with real-time updates, role-based access, and analytics dashboards.",
      "Engineered end-to-end scoring workflows, analytics dashboards, and the PostgreSQL-backed REST APIs powering them.",
      "Designed concurrent assessment session handling to keep live exams reliable under heavy load.",
    ],
    experienceLinks: {},
    experienceOrg: {
      link: "",
      name: "Streaksha",
      websiteDisplayName: "",
    },
    experienceStatus: {
      endAt: "May, 2026",
      startAt: "Feb, 2026",
    },
    experienceTech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "RBAC",
      "State Management",
    ],
    experienceTitle: "Full-Stack Developer Intern",
    orgDescription:
      "Streaksha builds multi-tenant assessment and analytics platforms for schools and education teams.",
    slug: "streaksha",
  },
  {
    category: "Community & Leadership",
    experienceDescription: [],
    experienceLinks: { website: "https://gdgc.hackmol.com" },
    experienceOrg: {
      link: "https://gdgc.hackmol.com",
      name: "GDGC NIT Jalandhar",
      websiteDisplayName: "gdgc.hackmol.com",
    },
    experienceStatus: {
      endAt: "Present",
      startAt: "Nov, 2025",
    },
    experienceTech: [],
    experienceHistory: [
      {
        endAt: "Present",
        role: "Web Development Lead",
        startAt: "Oct 2026",
      },
      {
        endAt: "Oct 2026",
        role: "Core Member · Web Development",
        startAt: "Nov 2025",
      },
    ],
    experienceTitle: "Web Development Lead",
    orgDescription: "A student developer community at NIT Jalandhar.",
    slug: "gdgc-nit-jalandhar",
  },
] as const satisfies readonly Experience[];

