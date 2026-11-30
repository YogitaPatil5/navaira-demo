import type { Metadata } from "next";
import { CourseSyllabus } from "@/components/sections/CourseSyllabus";
import { pythonProgrammingCourse } from "@/constants/courses-data/python-programming";

export const metadata: Metadata = {
  title: pythonProgrammingCourse.metaTitle,
  description: pythonProgrammingCourse.metaDescription,
  alternates: { canonical: "/courses/python-programming" },
};

export default function PythonProgrammingPage() {
  return <CourseSyllabus data={pythonProgrammingCourse} />;
}
