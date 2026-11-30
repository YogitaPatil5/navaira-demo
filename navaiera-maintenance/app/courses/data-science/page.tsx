import type { Metadata } from "next";
import { CourseSyllabus } from "@/components/sections/CourseSyllabus";
import { dataScienceCourse } from "@/constants/courses-data/data-science";

export const metadata: Metadata = {
  title: dataScienceCourse.metaTitle,
  description: dataScienceCourse.metaDescription,
  alternates: { canonical: "/courses/data-science" },
};

export default function DataSciencePage() {
  return <CourseSyllabus data={dataScienceCourse} />;
}
