import { Brain, GraduationCap, Building2, Boxes } from "lucide-react";

export const services = [
  {
    slug: "ai-consulting",
    href: "/services/ai-consulting",
    icon: Brain,
    colorClass: "bg-brand-yellow text-[#5b4200]",
    tag: "FOR INSTITUTES & TRAINING ORGANIZATIONS",
    title: "AI Consulting & Advisory",
    description:
      "Curriculum design, tool selection, and workshop delivery for institutes running AI/ML/GenAI programs — from a single workshop to a full syllabus.",
  },
  {
    slug: "train-the-trainer",
    href: "/services/train-the-trainer",
    icon: GraduationCap,
    colorClass: "bg-brand-teal",
    tag: "FOR INSTITUTES & EDUCATORS",
    title: "Train-the-Trainer Certification",
    description:
      "We enable your faculty to teach AI confidently — curriculum, hands-on labs, and a certification that stands behind them.",
  },
  {
    slug: "corporate-upskilling",
    href: "/services/corporate-upskilling",
    icon: Building2,
    colorClass: "bg-brand-orange",
    tag: "FOR ENGINEERING ORGS",
    title: "Corporate Upskilling",
    description:
      "Cohort programs that take your teams from AI-curious to AI-capable, mapped to the tools and problems they work on daily.",
  },
  {
    slug: "custom-ai-solutions",
    href: "/services/custom-ai-solutions",
    icon: Boxes,
    colorClass: "bg-brand-purple",
    tag: "DONE-FOR-YOU BUILDS",
    title: "Custom AI Solutions",
    description:
      "Need it built, not taught? We design and ship the RAG agent, pipeline, or matching system end-to-end for your business.",
  },
];
