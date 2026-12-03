"use client";

import { ArrowRight, GlobeIcon, X } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Dialog } from "@base-ui/react/dialog";

import { Icons } from "@/components/icons";
import { MediaPreview } from "@/components/media-preview";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import type { GlimpseData } from "@/components/ui/glimpse/types";
import { Title } from "@/components/ui/title";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ROUTES } from "@/constants/routes";
import { trackExternalLinkClick, trackProjectDetailClick } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";

interface ProjectLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  isGrid: boolean;
  preview?: GlimpseData | null;
  listClassName?: string;
}

const ProjectLink = ({
  href,
  label,
  icon,
  isGrid,
  preview,
  listClassName,
  slug,
  title,
}: ProjectLinkProps & { slug: string; title: string }) => {
  const handleClick = () => {
    trackExternalLinkClick({
      context: "project_item",
      link_type: label.toLowerCase(),
      slug,
      title,
      url: href,
    });
  };

  if (isGrid) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              nativeButton={false}
              render={
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  onClick={handleClick}
                />
              }
            />
          }
        >
          {icon}
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <AppLink
      className={cn(
        "text-muted-foreground min-w-[60px] text-xs font-normal",
        listClassName
      )}
      href={href}
      target="_blank"
      external
      previewSide="bottom"
      preview={preview}
      eventName="external_link_click"
      eventProperties={{
        context: "project_item",
        link_type: label.toLowerCase(),
        slug,
        title,
        url: href,
      }}
    >
      {label}
    </AppLink>
  );
};

interface ProjectItemProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    Pick<Project, "slug" | "title" | "description" | "links"> {
  details?: Project["details"];
  image?: string;
  showHeader?: boolean;
  variant?: string;
  previews?: Record<string, GlimpseData>;
}

const ProjectItem = ({
  slug,
  title,
  links,
  description,
  details,
  image: projectImageProp,
  showHeader = true,
  className,
  variant = "list",
  previews,
  ...attr
}: ProjectItemProps) => {
  const isGrid = variant === "grid";
  const image = projectImageProp || previews?.[links?.website ?? ""]?.image || "";

  const titleLink = (
    <Link
      href={`${ROUTES.PROJECTS}/${slug}`}
      className="hover:underline underline-offset-4"
      onClick={() =>
        trackProjectDetailClick(slug, title, showHeader ? "home" : "listing")
      }
    >
      {title}
    </Link>
  );

  return (
    <div
      className={cn(
        "w-full space-y-1 py-4 transition-opacity duration-200",
        className
      )}
      {...attr}
    >
      {isGrid && image && (
        <MediaPreview
          src={image}
          title={title}
          className="mb-2 aspect-1200/630"
        />
      )}
      <div className="flex items-center justify-between gap-4">
        <Title
          className="font-sans text-base font-normal"
          render={showHeader ? <h3>{titleLink}</h3> : <h2>{titleLink}</h2>}
        />
        <div className="flex shrink-0 flex-row items-center justify-start gap-1.5">
          {links.website && (
            <ProjectLink
              href={links.website}
              label="Website"
              icon={<GlobeIcon />}
              isGrid={isGrid}
              preview={previews?.[links.website]}
              listClassName="min-w-[66px]"
              slug={slug}
              title={title}
            />
          )}
          {links.github && (
            <ProjectLink
              href={links.github}
              label="GitHub"
              icon={<Icons.github />}
              isGrid={isGrid}
              preview={previews?.[links.github]}
              slug={slug}
              title={title}
            />
          )}
        </div>
      </div>

      <p className="text-muted-foreground text-sm font-normal">{description}</p>
      {!showHeader && details ? (
        <Dialog.Root>
          <Dialog.Trigger
            className="group/more mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            More details
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 group-hover/more:translate-x-0.5"
            />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/75 backdrop-blur-[2px] data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0 motion-reduce:animate-none" />
            <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
              <Dialog.Popup className="relative my-auto w-full max-w-xl rounded-md border border-border bg-background px-5 py-6 text-foreground shadow-xl outline-none data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 motion-reduce:animate-none sm:px-8 sm:py-8">
                <Dialog.Close
                  aria-label="Close project details"
                  className="absolute right-4 top-4 inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:top-6"
                >
                  <X aria-hidden="true" className="size-4" />
                </Dialog.Close>
                <p className="eyebrow pr-10">PROJECT DETAILS</p>
                <Dialog.Title className="mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                  {title}
                </Dialog.Title>
                <Dialog.Description className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                  {description}
                </Dialog.Description>

                <dl className="mt-7 divide-y divide-border border-y border-border">
                  <div className="grid gap-1.5 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5">
                    <dt className="eyebrow">What it does</dt>
                    <dd className="text-sm leading-6 text-muted-foreground">
                      {details.whatItDoes}
                    </dd>
                  </div>
                  <div className="grid gap-1.5 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5">
                    <dt className="eyebrow">How it works</dt>
                    <dd className="text-sm leading-6 text-muted-foreground">
                      {details.howItWorks}
                    </dd>
                  </div>
                  <div className="grid gap-1.5 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5">
                    <dt className="eyebrow">Built with</dt>
                    <dd className="text-sm leading-6 text-muted-foreground">
                      {details.builtWith.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
      ) : null}
    </div>
  );
};

export { ProjectItem, type ProjectItemProps };
