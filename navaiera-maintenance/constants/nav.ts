import { BookOpen, Video, Wrench, Briefcase } from "lucide-react";
import type { NavDropdown, NavEntry, FooterLinkGroup } from "@/types";
import { services } from "@/constants/services";

export const programsDropdown: NavDropdown = {
  label: "Programs",
  href: "/courses",
  items: [
    {
      label: "Live Classes",
      description: "All courses & live cohorts",
      href: "/courses?tab=live-classes",
      colorClass: "bg-brand-purple",
      icon: BookOpen,
    },
    {
      label: "Webinars",
      description: "Live sessions — coming soon",
      href: "/courses?tab=webinars",
      colorClass: "bg-brand-blue",
      icon: Video,
    },
    {
      label: "Workshops",
      description: "Hands-on intensives — coming soon",
      href: "/courses?tab=workshops",
      colorClass: "bg-brand-teal",
      icon: Wrench,
    },
    {
      label: "Internship",
      description: "Real-world project experience — coming soon",
      href: "/courses?tab=internship",
      colorClass: "bg-brand-orange",
      icon: Briefcase,
    },
  ],
};

// Derived from the same `services` data used on /services and each
// dedicated service page, so the nav dropdown, hub grid, and detail pages
// can never drift out of sync with each other again.
export const servicesDropdown: NavDropdown = {
  label: "Services",
  href: "/services",
  items: services.map((s) => ({
    label: s.title.replace(" & Advisory", "").replace(" Certification", ""),
    description: s.description.split(" — ")[0] ?? s.description,
    href: s.href,
    // services.ts pairs some colors with a dark text-* utility for card
    // contrast (e.g. yellow) — strip that here, nav badges always want a
    // plain colored background with a white icon on top.
    colorClass: s.colorClass.split(" ").find((c) => c.startsWith("bg-")) ?? "bg-brand-blue",
    icon: s.icon,
  })),
};

export const primaryNav: NavEntry[] = [
  { type: "link", data: { label: "Home", href: "/" } },
  { type: "dropdown", data: programsDropdown },
  { type: "dropdown", data: servicesDropdown },
  { type: "link", data: { label: "Blog", href: "/blog" } },
  { type: "link", data: { label: "Contact", href: "/contact" } },
  { type: "link", data: { label: "About", href: "/about" } },
];

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Courses",
    links: [
      { label: "Generative AI", href: "/courses/generative-ai" },
      { label: "Python Programming", href: "/courses/python-programming" },
      { label: "Machine Learning", href: "/courses/machine-learning" },
      { label: "Project-Based Learning", href: "/courses/project-based-learning" },
      { label: "Data Science & Generative AI", href: "/courses/data-science" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: s.href })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];
