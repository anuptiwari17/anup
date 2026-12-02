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
    category: "Software Development",
    experienceDescription: [
      "Built notification services for sending messages to one person or many, with logs and automatic retries for failed deliveries.",
      "Added a meaning-based search feature to help people find relevant information in the app.",
      "Built shared Flutter components and improved how the app updates its screens.",
    ],
    experienceLinks: {},
    experienceOrg: {
      link: "",
      name: "Byteoski Developers",
      websiteDisplayName: "",
    },
    experienceStatus: {
      endAt: "Jul, 2026",
      startAt: "Jun, 2026",
    },
    experienceTech: [
      "FastAPI",
      "Python",
      "Microservices",
      "Vector Search",
      "Flutter",
      "RESTful APIs",
    ],
    experienceTitle: "Software Developer Intern",
    orgDescription:
      "Byteoski Developers builds modern web and mobile software solutions, high-throughput microservices, and AI-assisted data pipelines.",
    slug: "byteoski",
  },
  {
    category: "EdTech & Analytics",
    experienceDescription: [
      "Built assessment tools for schools, with live updates for students and staff.",
      "Worked on scoring, dashboards, and the data that powers them.",
      "Helped keep assessment sessions reliable when many people were using them at once.",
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
      "Streaksha builds assessment tools and dashboards for schools and education teams.",
    slug: "streaksha",
  },
  {
    category: "Community & Leadership",
    experienceDescription: [],
    experienceLinks: {},
    experienceOrg: {
      link: "",
      name: "GDGC NIT Jalandhar",
      websiteDisplayName: "",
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

