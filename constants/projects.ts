import { SITE } from "@/constants/site";
import type {
  Project,
  ProjectSource,
  ProjectSourceOption,
} from "@/types/projects";

export const HOME_FEATURED_PROJECT_COUNT = 4 as const;

export const PROJECT_SOURCES = [
  {
    image: SITE.AUTHOR.AVATAR,
    label: "Personal",
    value: "personal",
  },
] as const satisfies readonly ProjectSourceOption[];

export const DEFAULT_PROJECT_SOURCE: ProjectSource = "personal";

export const PROJECTS = [
  {
    category: "Distributed Systems & RAG",
    date: {
      month: "July",
      year: 2026,
    },
    description:
      "Ask questions about PDFs, websites, and videos, with answers linked back to their sources.",
    featured: true,
    image: "/projects/cirix.png",
    links: {
      github: "https://github.com/anuptiwari17/cirix",
      website: "https://cirix.vercel.app",
    },
    slug: "cirix",
    source: "personal",
    title: "Cirix",
  },
  {
    category: "Enterprise Systems",
    date: {
      month: "June",
      year: 2026,
    },
    description:
      "A team task app with roles, live updates, and clear progress reports.",
    featured: true,
    image: "/projects/nucleo.png",
    links: {
      github: "https://github.com/anuptiwari17/nucleo",
      website: "https://nucleoorg.vercel.app",
    },
    slug: "nucleo",
    source: "personal",
    title: "Nucleo",
  },
  {
    category: "Systems Programming",
    description:
      "A small in-memory key-value server in C++17, built to learn how data stores and TCP servers work.",
    featured: true,
    image: "/projects/torus.svg",
    links: {
      github: "https://github.com/anuptiwari17/torus",
    },
    slug: "torus",
    source: "personal",
    title: "Torus",
  },
  {
    category: "API",
    description:
      "A lightweight API client that sends requests, inspects responses, and uses AI to explain failed calls.",
    featured: true,
    image: "/projects/glint.png",
    links: {
      github: "https://github.com/anuptiwari17/Glint",
      website: "https://glintapi.vercel.app/",
    },
    slug: "glint",
    source: "personal",
    title: "Glint",
  },
  {
    category: "Civic Automation Platform",
    date: {
      month: "May",
      year: 2026,
    },
    description:
      "Report a local issue, follow its progress, and build support for a petition.",
    featured: false,
    image: "/projects/nyaysetu.png",
    links: {
      github: "https://github.com/anuptiwari17/nyaysetu",
      website: "https://nyaysetu-c8c4.vercel.app/",
    },
    slug: "nyaysetu",
    source: "personal",
    title: "NyaySetu",
  },
  {
    category: "Software Development",
    date: {
      month: "August",
      year: 2026,
    },
    description:
      "A software asset management interface for tracking licenses, compliance, and usage.",
    featured: false,
    image: "/projects/sriska.png",
    links: {
      github: "https://github.com/anuptiwari17/sam",
      website: "https://samorg.vercel.app/",
    },
    slug: "sriska",
    source: "personal",
    title: "Sriska",
  },
] satisfies readonly Project[];
