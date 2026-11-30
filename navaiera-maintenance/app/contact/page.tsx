import type { Metadata } from "next";
import { Mail, MapPin, Users } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact NavAiEra for courses, corporate training and AI consulting.",
  alternates: { canonical: "/contact" },
};

const infoItems = [
  {
    icon: Mail,
    label: "Email",
    value: (
      <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-blue">
        {siteConfig.email}
      </a>
    ),
  },
  {
    icon: MapPin,
    label: "Location",
    value: <span>{siteConfig.location} · Online worldwide</span>,
  },
  {
    icon: Users,
    label: "For teams",
    value: (
      <span>Include your team size, current stack and the capability you want to build.</span>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        pill="Contact"
        heading="Let's talk"
        lead="Questions about a course, corporate training, consulting or careers? We're here to help."
      />

      <section className="bg-bg-soft py-16 md:py-20">
        <div className="container-wrap grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg border border-line bg-surface p-7 shadow-sm">
            <p className="text-[13px] font-bold uppercase tracking-widest text-ink2">
              Get in touch
            </p>
            <p className="mt-2 text-sm text-muted">We typically reply within one business day.</p>
            <div className="mt-6 grid gap-5">
              {infoItems.map((item) => (
                <div key={item.label} className="flex gap-3">
                  <item.icon className="mt-0.5 h-5 w-5 flex-none text-brand-blue" />
                  <div>
                    <b className="block text-sm">{item.label}</b>
                    <span className="text-sm text-muted">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
