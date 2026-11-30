import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IconCard } from "@/components/sections/IconCard";
import { services } from "@/constants/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bangalore-based AI school and studio. Project-first courses in Generative AI, Python, and Machine Learning, plus AI consulting, train-the-trainer certification, and corporate upskilling.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        pill="Services"
        heading={
          <>
            Beyond the classroom —{" "}
            <span className="text-gradient">AI that ships for your team.</span>
          </>
        }
        lead="The same in-depth, hands-on approach we bring to teaching, applied to your organisation's data, educators, and engineers."
      />

      <section className="py-16 md:py-20" id="services">
        <div className="container-wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <IconCard
                key={s.slug}
                icon={s.icon}
                colorClass={s.colorClass}
                tag={s.tag}
                title={s.title}
                description={s.description}
                href={s.href}
                ctaLabel="Learn more"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
