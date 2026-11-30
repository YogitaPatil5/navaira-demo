import type { Metadata } from "next";
import { CourseSyllabus } from "@/components/sections/CourseSyllabus";
import { machineLearningCourse } from "@/constants/courses-data/machine-learning";

export const metadata: Metadata = {
  title: machineLearningCourse.metaTitle,
  description: machineLearningCourse.metaDescription,
  alternates: { canonical: "/courses/machine-learning" },
};

export default function MachineLearningPage() {
  return <CourseSyllabus data={machineLearningCourse} />;
}
