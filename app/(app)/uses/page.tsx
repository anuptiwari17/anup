import { Title } from "@/components/ui/title";
import { SoftwareSection } from "@/components/uses/software-section";
import { ROUTES } from "@/constants/routes";
import { BreadcrumbJsonLd, usesBreadcrumbs } from "@/seo/json-ld";
import { createMetadata } from "@/seo/metadata";

const DESCRIPTION =
  "Technologies, frameworks, and tools I use daily.";

export const metadata = createMetadata({
  canonical: ROUTES.USES,
  description: DESCRIPTION,
  title: "Uses",
});

const UsesPage = () => {
  return (
    <>
      <BreadcrumbJsonLd items={usesBreadcrumbs()} />
      <header className="route-heading animate-slide-in">
        <p className="eyebrow">TOOLS I LIKE WORKING WITH</p>
        <Title className="mt-3 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">Tools</Title>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">{DESCRIPTION}</p>
      </header>

      <SoftwareSection />
    </>
  );
};

export default UsesPage;
