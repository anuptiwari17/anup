import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ContentTOC } from "@/components/content-toc";
import { MdxBody } from "@/components/mdx-body";
import { TrackedProjectLinks } from "@/components/project/tracked-links";
import { glimpse } from "@/components/ui/glimpse/server";
import { Title } from "@/components/ui/title";
import { ROUTES } from "@/constants/routes";
import { getProjectMdxEntry } from "@/lib/content/projects";
import { tocFromMdast } from "@/lib/content/toc";
import {
  formatProjectDate,
  getProjectBySlug,
  getProjectSlugs,
} from "@/lib/projects";
import { BreadcrumbJsonLd, projectsBreadcrumbs } from "@/seo/json-ld";
import { createMetadata } from "@/seo/metadata";
import type { Project } from "@/types/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
  getProjectSlugs().map((slug) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return createMetadata({
    canonical: `${ROUTES.PROJECTS}/${project.slug}`,
    category: "Project",
    description: project.description,
    title: project.title,
  });
};

const getPreviewImage = async (project: Project): Promise<string | null> => {
  if (project.image) {
    return project.image;
  }

  const url = project.links.website;
  if (!url) {
    return null;
  }

  const data = await glimpse(url);
  return data.image;
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const mdxEntry = getProjectMdxEntry(slug);

  if (!project || !mdxEntry) {
    notFound();
  }

  const { default: Content, _mdast } = mdxEntry.compiled;
  const tocItems = tocFromMdast(_mdast);
  const previewImage = await getPreviewImage(project);
  const imageSrc = project.image ?? previewImage;

  return (
    <>
      <BreadcrumbJsonLd
        items={projectsBreadcrumbs({
          name: project.title,
          path: `${ROUTES.PROJECTS}/${project.slug}`,
        })}
      />

      <ContentTOC items={tocItems} />

      <article className="project-detail">
        <header className="route-heading animate-slide-in">
          <p className="eyebrow">
            {project.category.toUpperCase()}
            {project.date && ` · ${formatProjectDate(project.date).toUpperCase()}`}
          </p>
          <Title className="mt-3 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">{project.title}</Title>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">{project.description}</p>
        </header>

        {imageSrc && (
          <div className="project-detail-image animate-slide-in delay-100">
            <div className="relative aspect-[1.58] w-full overflow-hidden rounded-sm">
              <Image
                src={imageSrc}
                alt={project.title}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>
        )}

        <TrackedProjectLinks
          slug={project.slug}
          title={project.title}
          links={project.links}
        />

        <MdxBody className="delay-300 mt-10" Content={Content} />
      </article>
    </>
  );
};

export default ProjectPage;
