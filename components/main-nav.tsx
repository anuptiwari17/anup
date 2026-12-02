"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ROUTES } from "@/constants/routes";
import { getActiveSection } from "@/lib/nav";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types/nav";

interface NavItemConfig {
  href: string;
  id: SectionId;
  label: string;
}

const NAV_ITEMS: NavItemConfig[] = [
  { href: `${ROUTES.HOME}#work`, id: "projects", label: "Work" },
  { href: `${ROUTES.HOME}#experience`, id: "experiences", label: "Experience" },
  { href: `${ROUTES.HOME}#about`, id: "home", label: "About" },
  { href: ROUTES.RESUME, id: "resume", label: "Resume" },
];

const MainNav = () => {
  const pathname = usePathname();
  const activeSection = getActiveSection(pathname);

  return (
    <nav aria-label="Main navigation" className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth min-w-0 py-0.5">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname !== ROUTES.HOME && activeSection === item.id;
        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "nav-link font-sans text-xs sm:text-sm font-medium tracking-tight transition-colors duration-200 px-2.5 py-2 shrink-0 select-none",
              item.label === "Experience" && "experience-nav",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

export { MainNav };
