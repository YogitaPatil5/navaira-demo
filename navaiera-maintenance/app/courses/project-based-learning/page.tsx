import type { Metadata } from "next";
import { CourseSyllabus } from "@/components/sections/CourseSyllabus";
import { projectBasedLearningCourse } from "@/constants/courses-data/project-based-learning";

export const metadata: Metadata = {
  title: projectBasedLearningCourse.metaTitle,
  description: projectBasedLearningCourse.metaDescription,
  alternates: { canonical: "/courses/project-based-learning" },
};

export default function ProjectBasedLearningPage() {
  return <CourseSyllabus data={projectBasedLearningCourse} />;
}
