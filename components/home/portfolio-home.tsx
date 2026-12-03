import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { EXPERIENCES } from "@/constants/experiences";
import { LINK } from "@/constants/links";
import { getFeaturedProjects } from "@/lib/projects";

const FEATURED_PROJECTS = getFeaturedProjects();

const PROJECT_DESCRIPTIONS: Record<string, string> = {
  cirix: "Ask questions about PDFs, websites, and videos, with answers linked back to their sources.",
  nucleo: "A team task app with roles, live updates, and clear progress reports.",
  nyaysetu: "A way to report local issues, follow their progress, and build support for a petition.",
  sriska: "A software asset platform with a clear interface for tracking licenses and usage.",
  glint: "Send API requests, inspect responses, and get help understanding failed calls.",
  torus: "A small C++ key-value server that handles TCP clients and expiring data.",
};

const PROJECT_LABELS: Record<string, string> = {
  cirix: "AI · Search",
  nucleo: "Team tools",
  nyaysetu: "Civic technology",
  sriska: "Product design",
  glint: "API tools",
  torus: "C++ · Systems",
};

const SectionHeading = ({ title, id }: { title: string; id: string }) => (
  <h2 id={id} className="section-heading">
    {title}
  </h2>
);

const formatPeriod = (start: string, end: string) =>
  `${start.replace(",", "")} — ${end.replace(",", "")}`;

const PortfolioHome = () => (
  <div className="portfolio-home">
    <section className="intro-section" aria-labelledby="intro-title">
      <h1 id="intro-title" className="intro-title">
        Hi, I’m Anup.
      </h1>
      <p className="intro-role">
        Software developer based in Jalandhar, India.
      </p>
      <p>
        I build web apps and backend services. I like making products easy to
        use and dependable behind the scenes.
      </p>
      <p>
        My recent projects include an API testing tool that uses AI to explain
        failed requests, a tool for finding answers in documents and videos,
        and a small key-value server in C++.
        <a className="inline-link" href="#work"> Take a look at a few projects</a>.
        You can also read my <Link className="inline-link" href="/resume">résumé</Link> or
        <a className="inline-link" href={`mailto:${LINK.EMAIL}`}> get in touch</a>.
      </p>
    </section>

    <section id="work" className="page-section" aria-labelledby="work-title">
      <SectionHeading title="Projects" id="work-title" />
      <div className="project-grid">
        {FEATURED_PROJECTS.map((project) => (
          <article className="project-card" key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="project-image-link group"
              aria-label={`Read about ${project.title}`}
            >
              {project.image ? (
                <div className="project-image-wrap">
                  <Image
                    src={project.image}
                    alt={`${project.title} interface preview`}
                    fill
                    sizes="(max-width: 720px) 100vw, 45vw"
                    className="project-image"
                  />
                </div>
              ) : (
                <div className="project-image-wrap project-image-placeholder">
                  <span>{PROJECT_LABELS[project.slug] ?? project.category}</span>
                  <strong>{project.title}</strong>
                  <small>Built by Anup Tiwari</small>
                </div>
              )}
            </Link>
            <div className="project-meta-row">
              <h3 className="project-title">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <span className="project-category">
                {PROJECT_LABELS[project.slug] ?? project.category}
              </span>
            </div>
            <p className="project-description">
              {PROJECT_DESCRIPTIONS[project.slug] ?? project.description}
            </p>
            <div className="project-links">
              {project.links.website ? (
                <a href={project.links.website} target="_blank" rel="noopener noreferrer">
                  Live site <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ) : null}
              {project.links.github ? (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                  Source <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <Link href="/projects" className="section-more">
        More projects <ArrowRight aria-hidden="true" size={15} />
      </Link>
    </section>

    <section id="experience" className="page-section" aria-labelledby="experience-title">
      <SectionHeading title="Experience" id="experience-title" />
      <div className="experience-list">
        {EXPERIENCES.map((experience) => (
          <article className="experience-row" key={experience.slug}>
            {"experienceHistory" in experience &&
            experience.experienceHistory.length ? (
              <div className="experience-history-content sm:col-span-2">
                <h3 className="experience-history-heading experience-history-heading-home">
                  {experience.experienceOrg.name}
                </h3>
                <div className="experience-history">
                  {experience.experienceHistory.map((entry) => (
                    <div className="experience-history-row" key={entry.role}>
                      <span className="experience-history-title">{entry.role}</span>
                      <time className="experience-history-date">
                        {entry.startAt} – {entry.endAt}
                      </time>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="experience-topline">
                  <div>
                    <h3>{experience.experienceOrg.name}</h3>
                    <p className="experience-role">{experience.experienceTitle}</p>
                  </div>
                  <time className="experience-date">
                    {experience.slug === "hsbc"
                      ? "Summer 2027"
                      : formatPeriod(
                          experience.experienceStatus.startAt,
                          experience.experienceStatus.endAt,
                        )}
                  </time>
                </div>
                <p className="experience-description">
                  {experience.slug === "hsbc"
                    ? "Joining HSBC as a summer intern in 2027."
                    : experience.slug === "byteoski"
                    ? "Built notification and search services, and helped improve shared parts of a Flutter app."
                    : "Worked on assessment tools, live updates, scoring, and dashboards for schools and their teams."}
                </p>
              </>
            )}
          </article>
        ))}
      </div>
    </section>

    <section id="about" className="page-section about-section" aria-labelledby="about-title">
      <SectionHeading title="A little about me" id="about-title" />
      <div className="about-copy">
        <p>
          I’m Anup, a software developer from Jalandhar, India. I like turning
          ideas into useful software and learning by building things for real
          people.
        </p>
        <p className="about-location">
          <MapPin aria-hidden="true" size={15} /> Jalandhar, Punjab, India
        </p>
      </div>
    </section>

    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <p className="contact-invite">Have a project or an idea?</p>
      <div className="contact-row">
        <h2 id="contact-title">Let’s make something useful.</h2>
        <a className="button-primary" href={`mailto:${LINK.EMAIL}`}>
          Get in touch <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
      <p className="contact-email">{LINK.EMAIL}</p>
      <div className="social-links">
        <a href={LINK.GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={LINK.LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={LINK.X} target="_blank" rel="noopener noreferrer">X</a>
      </div>
    </section>
  </div>
);

export { PortfolioHome };
