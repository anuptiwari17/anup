import type { NavItem } from "@/types/nav";

import { ROUTES } from "./routes";
import { getBaseUrl } from "./url";
import { NAME, USER } from "./user";

const baseUrl = getBaseUrl();

export const SITE = {
  AUTHOR: {
    AVATAR: USER.avatar,
    NAME,
    TWITTER: "@offsidetwt",
  },
  DESCRIPTION: {
    LONG: "Anup Tiwari is a software developer in Jalandhar, India. He builds full-stack web apps and multi-tenant backend systems—currently engineering Biglyp ERP on Cloudflare Workers and joining HSBC as a summer intern in 2027.",
    SHORT: "I build full-stack web apps and multi-tenant backend systems.",
  },
  KEYWORDS: [
    "Anup Tiwari",
    "Software Developer",
    "Full-Stack Developer",
    "Backend Engineer",
    "TypeScript",
    "Cloudflare Workers",
    "Hono",
    "Drizzle ORM",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Multi-Tenant SaaS",
    "OpenAPI",
    "RBAC",
    "Portfolio",
  ],
  NAME,
  URL: baseUrl,
} as const;

export const META_THEME_COLORS = {
  dark: "#171816",
  light: "#f7f7f4",
};

export const UTM_PARAMS = {
  utm_source: new URL(baseUrl).hostname,
};

export const NAV_STANDALONE: NavItem[] = [
  {
    href: ROUTES.HOME,
    id: "home",
    label: "home",
  },
  {
    href: ROUTES.CONTACT,
    id: "contact",
    label: "contact",
  },
];
