import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavPanelItem {
  label: string;
  description: string;
  href: string;
  colorClass: string;
  icon: LucideIcon;
}

export interface NavDropdown {
  label: string;
  href: string;
  items: NavPanelItem[];
}

export type NavEntry =
  | { type: "link"; data: NavLink }
  | { type: "dropdown"; data: NavDropdown };

export interface SocialLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}
