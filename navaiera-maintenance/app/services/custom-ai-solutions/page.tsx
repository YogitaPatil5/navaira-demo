import type { Metadata } from "next";
import { ServiceComingSoon } from "@/components/sections/ServiceComingSoon";
import { services } from "@/constants/services";

const service = services.find((s) => s.slug === "custom-ai-solutions")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: service.href },
};

export default function CustomAiSolutionsPage() {
  return <ServiceComingSoon {...service} />;
}
