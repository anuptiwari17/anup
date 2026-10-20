import { AboutSection } from "@/components/about/section";
import { ContactSection } from "@/components/contact/section";
import { ExperienceSection } from "@/components/experience/section";
import { FootballBanner } from "@/components/football/football-banner";
import { ProjectSection } from "@/components/project/section";
import { ROUTES } from "@/constants/routes";
import { BreadcrumbJsonLd } from "@/seo/json-ld";

const MainView = () => (
  <>
    <BreadcrumbJsonLd items={[{ name: "Home", path: ROUTES.HOME }]} />
    <FootballBanner />
    <AboutSection />
    <ProjectSection />
    <ExperienceSection />
    <ContactSection />
  </>
);

export default MainView;
