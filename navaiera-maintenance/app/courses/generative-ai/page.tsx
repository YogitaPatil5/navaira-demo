import type { Metadata } from "next";
import { CourseSyllabus } from "@/components/sections/CourseSyllabus";
import { generativeAiCourse } from "@/constants/courses-data/generative-ai";

export const metadata: Metadata = {
  title: generativeAiCourse.metaTitle,
  description: generativeAiCourse.metaDescription,
  alternates: { canonical: "/courses/generative-ai" },
};

export default function GenerativeAiPage() {
  return <CourseSyllabus data={generativeAiCourse} />;
}
