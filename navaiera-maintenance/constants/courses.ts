import { Sparkles, Network, Code2, BarChart3, Rocket } from "lucide-react";

export interface Course {
  slug: string;
  href: string;
  title: string;
  description: string;
  image: string;
  icon: typeof Sparkles;
  colorClass: string;
  comingSoon?: boolean;
}

export const courses: Course[] = [
  {
    slug: "generative-ai",
    href: "/courses/generative-ai",
    title: "Generative AI",
    description:
      "Prompt engineering, RAG, vector search, and multi-agent systems with LangChain — all the way to production pipelines you can deploy.",
    image: "/images/courses/generative-ai.jpg",
    icon: Sparkles,
    colorClass: "text-brand-purple",
  },
  {
    slug: "machine-learning",
    href: "/courses/machine-learning",
    title: "Machine Learning",
    description:
      "Classic ML through deep learning, with honest evaluation on real datasets and models that actually get deployed and monitored.",
    image: "/images/courses/machine-learning.jpg",
    icon: Network,
    colorClass: "text-brand-teal",
  },
  {
    slug: "python-programming",
    href: "/courses/python-programming",
    title: "Python Programming",
    description:
      "From your first script to clean, tested, production-grade Python. The foundation every data and AI role is built on.",
    image: "/images/courses/python-programming.jpg",
    icon: Code2,
    colorClass: "text-brand-blue",
  },
  {
    slug: "data-science",
    href: "/courses/data-science",
    title: "Data Science & Generative AI",
    description:
      "A complete zero-to-advanced path: Python and data through Machine Learning, Deep Learning, Computer Vision, NLP, Generative AI and Agentic AI — with an end-to-end project portfolio.",
    image: "/images/courses/data-science.svg",
    icon: BarChart3,
    colorClass: "text-brand-green",
  },
  {
    slug: "project-based-learning",
    href: "/courses/project-based-learning",
    title: "Project-Based Learning",
    description:
      "A growing monthly catalog of real Data Science, ML and Computer Vision builds — Beginner to Advanced, mentored end-to-end.",
    image: "/images/courses/project-based-learning.svg",
    icon: Rocket,
    colorClass: "text-brand-orange",
  },
];
