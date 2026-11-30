import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

const routes = [
  "",
  "/about",
  "/services",
  "/services/ai-consulting",
  "/services/train-the-trainer",
  "/services/corporate-upskilling",
  "/services/custom-ai-solutions",
  "/courses",
  "/courses/generative-ai",
  "/courses/machine-learning",
  "/courses/python-programming",
  "/courses/data-science",
  "/courses/project-based-learning",
  "/blog",
  "/faq",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
