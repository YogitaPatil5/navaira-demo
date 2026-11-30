import type { LucideIcon } from "lucide-react";

export interface CourseHeroStat {
  icon: LucideIcon;
  label: string;
}

export interface CourseLearnPoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface CourseModule {
  phase: string;
  num: string;
  title: string;
  topics: string[];
}

export interface CourseFaqItem {
  q: string;
  a: string;
}

export interface CourseSyllabusData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  liveChip: string;
  lead: string;
  heroStats: CourseHeroStat[];
  overviewEyebrow: string;
  overviewHeading: string;
  overviewLeadBold: string;
  overviewBody: string;
  overviewBullets: { label: string; body: string }[];
  learnPoints: CourseLearnPoint[];
  modules: CourseModule[];
  curriculumNote?: string;
  skills: string[];
  faqs: CourseFaqItem[];
  ctaHeading: string;
  ctaBody: string;
}
