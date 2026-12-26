import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { HomeExperienceItem } from "@/components/experience/home-experience-item";
import { EXPERIENCES } from "@/constants/experiences";
import { LINK } from "@/constants/links";
import { getFeaturedProjects } from "@/lib/projects";

const FEATURED_PROJECTS = getFeaturedProjects();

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
        I build full-stack web apps and multi-tenant backend systems. Right now
        I’m building the backend for Biglyp ERP on Cloudflare Workers, and I’m
        joining HSBC as a summer intern in 2027.
      </p>
      <p>
        <a className="inline-link" href="#work">Take a look at a few projects</a>,
        read my <Link className="inline-link" href="/resume">résumé</Link>, or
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
                  <span>{project.category}</span>
                  <strong>{project.title}</strong>
                  <small>Built by Anup Tiwari</small>
                </div>
              )}
            </Link>
            <div className="project-meta-row">
              <h3 className="project-title">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <span className="project-category">{project.category}</span>
            </div>
            <p className="project-description">{project.description}</p>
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
        {EXPERIENCES.map((experience) => {
          if (
            "experienceHistory" in experience &&
            experience.experienceHistory.length
          ) {
            return (
              <article className="experience-row" key={experience.slug}>
                <div className="experience-history-content sm:col-span-2">
                  <h3 className="experience-history-heading experience-history-heading-home">
                    {experience.experienceOrg.link ? (
                      <a
                        href={experience.experienceOrg.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="experience-org-link group/org"
                      >
                        {experience.experienceOrg.name}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover/org:translate-x-0.5 group-hover/org:-translate-y-0.5 group-hover/org:text-ring"
                        />
                      </a>
                    ) : (
                      experience.experienceOrg.name
                    )}
                  </h3>
                  <div className="experience-history">
                    {experience.experienceHistory.map((entry) => (
                      <div className="experience-history-row" key={entry.role}>
                        <span className="experience-history-title">
                          {entry.role}
                        </span>
                        <time className="experience-history-date">
                          {entry.startAt} – {entry.endAt}
                        </time>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          }

          const summary =
            experience.slug === "hsbc"
              ? "Joining HSBC as a summer intern in 2027."
              : (experience.experienceDescription[0] ?? "");

          const details =
            experience.slug === "hsbc"
              ? []
              : experience.experienceDescription.slice(1);

          return (
            <HomeExperienceItem
              key={experience.slug}
              orgName={experience.experienceOrg.name}
              orgLink={experience.experienceOrg.link || undefined}
              roleTitle={experience.experienceTitle}
              periodLabel={
                experience.slug === "hsbc"
                  ? "Summer 2027"
                  : formatPeriod(
                      experience.experienceStatus.startAt,
                      experience.experienceStatus.endAt
                    )
              }
              isCurrent={experience.experienceStatus.endAt === "Present"}
              summary={summary}
              details={details}
              tech={experience.experienceTech}
            />
          );
        })}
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
