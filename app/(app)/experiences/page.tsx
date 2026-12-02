import { ExperiencesView } from "@/components/experience/view";
import { Section } from "@/components/ui/section";
import { Title } from "@/components/ui/title";
import { ROUTES } from "@/constants/routes";
import { getExperiences } from "@/lib/experiences";
import { BreadcrumbJsonLd, experiencesBreadcrumbs } from "@/seo/json-ld";
import { createMetadata } from "@/seo/metadata";

const DESCRIPTION = "Where I have worked and what I shipped.";

export const metadata = createMetadata({
  canonical: ROUTES.EXPERIENCES,
  description: DESCRIPTION,
  title: "Experience",
});

const ExperiencesPage = () => {
  const experiences = getExperiences();

  return (
    <>
      <BreadcrumbJsonLd items={experiencesBreadcrumbs()} />
      <div className="route-heading animate-slide-in">
        <p className="eyebrow">THE WORK SO FAR</p>
        <Title className="mt-3 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">Experience</Title>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">{DESCRIPTION}</p>
      </div>
      <Section className="delay-100 flex flex-col py-2">
        <ExperiencesView showHeader={false} experiences={experiences} />
      </Section>
    </>
  );
};

export default ExperiencesPage;
