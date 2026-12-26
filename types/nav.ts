export type SectionId =
  | "contact"
  | "experiences"
  | "home"
  | "projects"
  | "resume";

export type NavGroupId = "extras" | "work";

export interface NavItem {
  href: string;
  id: SectionId;
  label: string;
}

export interface NavGroup {
  id: NavGroupId;
  label: string;
  items: NavItem[];
}
