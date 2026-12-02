import { Mail } from "lucide-react";
import Link from "next/link";

import { Icons } from "@/components/icons";
import { ModeToggle } from "@/components/mode-toggle";
import { LINK } from "@/constants/links";

const SOCIAL_LINKS = [
  { label: "GitHub", href: LINK.GITHUB, icon: Icons.github },
  { label: "LinkedIn", href: LINK.LINKEDIN, icon: Icons.linkedin },
  { label: "X", href: LINK.X, icon: Icons.x },
] as const;

const SiteHeader = () => (
  <header className="site-header">
    <div className="site-header-top">
      <Link href="/" className="site-brand" aria-label="Anup Tiwari, home">
        Anup Tiwari
      </Link>
      <ModeToggle />
    </div>
    <nav aria-label="Social links" className="site-social-links">
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="social-icon-link"
        >
          <Icon aria-hidden="true" className="size-4" />
        </a>
      ))}
      <a
        href={`mailto:${LINK.EMAIL}`}
        aria-label="Email Anup"
        className="social-icon-link"
      >
        <Mail aria-hidden="true" className="size-4" />
      </a>
    </nav>
  </header>
);

export { SiteHeader };
