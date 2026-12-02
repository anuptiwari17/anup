import { ProjectsView } from "@/components/project/view";
import type { GlimpseData } from "@/components/ui/glimpse/types";
import { Section } from "@/components/ui/section";
import { Title } from "@/components/ui/title";
import { ROUTES } from "@/constants/routes";
import { getProjects } from "@/lib/projects";
import { BreadcrumbJsonLd, projectsBreadcrumbs } from "@/seo/json-ld";
import { createMetadata } from "@/seo/metadata";

const DESCRIPTION = "A few products and tools I’ve built, from useful web apps to experiments.";

export const metadata = createMetadata({
  canonical: ROUTES.PROJECTS,
  description: DESCRIPTION,
  title: "Projects",
});

const ProjectsPage = () => {
  const projects = getProjects();
  const previews: Record<string, GlimpseData> = {};

  return (
    <>
      <BreadcrumbJsonLd items={projectsBreadcrumbs()} />
      <header className="route-heading animate-slide-in">
        <p className="eyebrow">A FEW THINGS I’VE MADE</p>
        <Title className="mt-3 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">Projects</Title>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">{DESCRIPTION}</p>
      </header>
      <Section className="delay-100 flex flex-col gap-4 py-2">
        <ProjectsView
          showHeader={false}
          showToolbar={false}
          projects={projects}
          previews={previews}
        />
      </Section>
    </>
  );
};

export default ProjectsPage;
