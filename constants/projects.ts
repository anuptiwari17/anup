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
    details: {
      whatItDoes:
        "Bring PDFs, web pages, and YouTube captions into one chat. Ask a question and get an answer with citations to the document page, website, or video time.",
      howItWorks:
        "Each source has its own text extractor, then the content flows through one retrieval pipeline. ChromaDB stores the embeddings, and a LangChain chain finds relevant passages for Gemini to answer from.",
      builtWith: ["Next.js", "FastAPI", "LangChain", "ChromaDB", "Gemini"],
    },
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
    category: "API",
    description:
      "A lightweight API client that sends requests, inspects responses, and uses AI to explain failed calls.",
    details: {
      whatItDoes:
        "A small workbench for building HTTP requests, inspecting responses, and getting help when an API call fails. Recent requests stay in the browser so they are easy to run again.",
      howItWorks:
        "Requests can go straight from the browser or through an Express proxy when a service blocks browser calls. Gemini can review failed responses and suggest what to check.",
      builtWith: ["React", "Express", "Axios", "Gemini"],
    },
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
    category: "Enterprise Systems",
    date: {
      month: "June",
      year: 2026,
    },
    description:
      "A team task app with roles, live updates, and clear progress reports.",
    details: {
      whatItDoes:
        "Helps organizations assign work and track progress across admins, managers, and employees. People see task changes as they happen and can record why work is complete or blocked.",
      howItWorks:
        "A React app talks to a Node and Express API backed by PostgreSQL. Role checks control who can manage teams and tasks, while Socket.IO sends live updates to the right organization.",
      builtWith: ["React", "Node.js", "Express", "PostgreSQL", "Socket.IO"],
    },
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
    details: {
      whatItDoes:
        "A command-line server that stores key-value data in memory and accepts commands such as SET, GET, and REMOVE over TCP. Keys can be set to expire after a time-to-live.",
      howItWorks:
        "It handles client connections on separate threads and keeps networking, command parsing, and storage in separate parts of the code. A mutex protects shared data while clients run at the same time.",
      builtWith: ["C++17", "TCP", "Threads"],
    },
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
    category: "Civic Automation Platform",
    date: {
      month: "May",
      year: 2026,
    },
    description:
      "Report a local issue, follow its progress, and build support for a petition.",
    details: {
      whatItDoes:
        "A civic issue platform for Jalandhar. Residents can report an issue to the right department, follow updates, or create a public petition when it needs wider attention.",
      howItWorks:
        "The app groups reports by topic and routes them to relevant departments, with status updates shown to residents. Its services use a PostgreSQL database to store reports and progress.",
      builtWith: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    },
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
    details: {
      whatItDoes:
        "A front-end concept for teams to review their software, licenses, usage, and compliance status in one place.",
      howItWorks:
        "The interface uses clear status cues and responsive views to make a large set of software assets easier to scan and manage.",
      builtWith: ["React", "Tailwind CSS", "GSAP", "Framer Motion"],
    },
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
