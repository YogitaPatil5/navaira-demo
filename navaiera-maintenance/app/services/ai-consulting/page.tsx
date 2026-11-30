import type { Metadata } from "next";
import { BookOpen, Wrench, Clock, Rocket, Briefcase, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "AI Consulting & Advisory",
  description:
    "Curriculum design, tool selection, and workshop delivery for institutes running AI/ML/GenAI programs — from a single workshop to a full syllabus.",
  alternates: { canonical: "/services/ai-consulting" },
};

const pillars = [
  {
    icon: BookOpen,
    title: "Syllabus & Curriculum Design",
    description:
      "AI/ML/GenAI curricula built around your learners' level, goals, and timeline — not a generic template.",
  },
  {
    icon: Wrench,
    title: "Tools & Tech Stack Guidance",
    description:
      "Clear recommendations on which AI/ML/GenAI tools and platforms actually fit your program, budget, and infrastructure.",
  },
  {
    icon: Clock,
    title: "Custom Workshops",
    description:
      "From a focused half-day session to a full week-long intensive — scoped to exactly what your cohort needs to walk away with.",
  },
  {
    icon: Rocket,
    title: "Project-Based Training",
    description:
      "Hands-on project curricula matched to your institute's requirements, so learners finish with real, demonstrable work.",
  },
  {
    icon: Briefcase,
    title: "Internship Program Design",
    description:
      "Structure and guidance for building a real AI/ML internship track for your students — not just a certificate at the end.",
  },
];

const process = [
  { step: "01", title: "Tell us your goal", body: "Share your learners, timeline, and what success looks like." },
  { step: "02", title: "Get a scoped plan", body: "A curriculum or workshop plan built specifically for your program." },
  { step: "03", title: "We deliver", body: "Design, tools guidance, and delivery — as much or as little as you need." },
];

export default function AiConsultingPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "AI Consulting & Advisory" },
        ]}
        pill="For Institutes & Training Organizations"
        heading={
          <>
            Curriculum and delivery support for{" "}
            <span className="text-gradient">AI/ML/GenAI programs.</span>
          </>
        }
        lead="We help institutes design and run their own AI/ML/GenAI programs — syllabus design, tool selection, workshops, project-based training, and internship structuring."
      />

      <section className="py-16 md:py-20">
        <div className="container-wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-md border border-line bg-surface p-6 shadow-sm">
                <span className="grid h-11 w-11 place-items-center rounded-sm bg-brand-yellow text-[#5b4200]">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-16 md:py-20">
        <div className="container-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[13px] font-bold uppercase tracking-widest text-ink2">
              How it works
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Scoped to your program, not a fixed package
            </h2>
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-3">
            {process.map((p) => (
              <div key={p.step} className="text-center">
                <span className="font-display text-2xl font-extrabold text-brand-blue">
                  {p.step}
                </span>
                <h3 className="mt-1 font-bold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-wrap">
          <div className="relative overflow-hidden rounded-lg bg-brand-navy p-9 text-center text-white shadow-lg md:p-12">
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              Let&rsquo;s design your program
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-white/75">
              Pricing depends on format, duration and cohort size — get in touch and
              we&rsquo;ll scope it together.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="/contact" variant="ghost" className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20">
                Contact us for pricing
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
