import Link from "next/link";

import { LINK } from "@/constants/links";

const SiteFooter = () => (
  <footer className="site-footer">
    <p>© {new Date().getFullYear()} Anup Tiwari</p>
    <nav aria-label="Footer links" className="footer-links">
      <Link href={LINK.GITHUB} target="_blank" rel="noopener noreferrer">
        GitHub
      </Link>
      <Link href={LINK.LINKEDIN} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </Link>
      <Link href={`mailto:${LINK.EMAIL}`}>Email</Link>
    </nav>
  </footer>
);

export { SiteFooter };
