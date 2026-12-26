"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

interface HomeExperienceItemProps {
  orgName: string;
  orgLink?: string;
  roleTitle: string;
  periodLabel: string;
  isCurrent?: boolean;
  summary: string;
  details?: readonly string[];
  tech?: readonly string[];
}

const HomeExperienceItem = ({
  orgName,
  orgLink,
  roleTitle,
  periodLabel,
  isCurrent = false,
  summary,
  details = [],
  tech = [],
}: HomeExperienceItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const hasDetails = details.length > 0 || tech.length > 0;

  return (
    <article className="experience-row">
      <div className="experience-topline">
        <div>
          <h3>
            {orgLink ? (
              <a
                href={orgLink}
                target="_blank"
                rel="noopener noreferrer"
                className="experience-org-link group/org"
              >
                {orgName}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover/org:translate-x-0.5 group-hover/org:-translate-y-0.5 group-hover/org:text-ring"
                />
              </a>
            ) : (
              orgName
            )}
          </h3>
          <p className="experience-role">{roleTitle}</p>
        </div>
        <time className="experience-date">
          {isCurrent ? (
            <span className="experience-current-dot" aria-hidden="true" />
          ) : null}
          {periodLabel}
        </time>
      </div>

      <div className="experience-body">
        <p className="experience-description">{summary}</p>

        {hasDetails ? (
          <>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setIsOpen((prev) => !prev)}
              className="experience-toggle group/toggle"
            >
              <span>{isOpen ? "Hide details" : "Role details"}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  isOpen
                    ? "rotate-180"
                    : "group-hover/toggle:translate-y-0.5"
                )}
              />
            </button>

            <div
              id={panelId}
              className={cn(
                "experience-panel",
                isOpen && "experience-panel-open"
              )}
              aria-hidden={!isOpen}
            >
              <div className="experience-panel-inner">
                <div className="experience-details">
                  {details.length > 0 ? (
                    <ul className="experience-highlights">
                      {details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}

                  {tech.length > 0 ? (
                    <ul className="experience-tech" aria-label="Technologies used">
                      {tech.map((item) => (
                        <li key={item} className="experience-tech-pill">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </article>
  );
};

export { HomeExperienceItem };
