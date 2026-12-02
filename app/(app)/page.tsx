import { PortfolioHome } from "@/components/home/portfolio-home";
import { ROUTES } from "@/constants/routes";
import { BreadcrumbJsonLd } from "@/seo/json-ld";

const MainView = () => (
  <>
    <BreadcrumbJsonLd items={[{ name: "Home", path: ROUTES.HOME }]} />
    <PortfolioHome />
  </>
);

export default MainView;
