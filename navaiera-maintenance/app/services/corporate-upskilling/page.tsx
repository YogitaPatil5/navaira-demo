import type { Metadata } from "next";
import { ServiceComingSoon } from "@/components/sections/ServiceComingSoon";
import { services } from "@/constants/services";

const service = services.find((s) => s.slug === "corporate-upskilling")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: service.href },
};

export default function CorporateUpskillingPage() {
  return <ServiceComingSoon {...service} />;
}
