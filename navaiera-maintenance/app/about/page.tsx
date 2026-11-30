import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Users, Wrench } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "About NavAiEra Technologies — practitioners who build what they teach, with certified, real-world AI/ML expertise behind every course.",
  alternates: { canonical: "/about" },
};

const roleTitle =
  "Yogita Patil · Founder · CEO · AI Educator · AI Consultant · GenAI/AI/ML Engineer · Data Scientist";

const stack = [
  "RAG systems",
  "Agentic AI (CrewAI, LangChain)",
  "AWS Cloud Practitioner",
  "FastAPI & production ML",
];

const pillars = [
  {
    icon: BookOpenCheck,
    title: "Live courses, not recordings",
    description:
      "Generative AI, Machine Learning, Python and Data Science — taught live, in small cohorts, with direct feedback on your work.",
    href: "/courses",
    cta: "See courses",
  },
  {
    icon: Wrench,
    title: "Taught by practitioners, not theorists",
    description:
      "The RAG pipelines, agentic systems and ML models in the curriculum are the same patterns used in real client work — not textbook examples.",
    href: "/services",
    cta: "See services",
  },
  {
    icon: Users,
    title: "For learners and teams",
    description:
      "Individual learners get project-first cohorts. Organisations get corporate upskilling, train-the-trainer programs and custom AI builds.",
    href: "/contact",
    cta: "Talk to us",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        pill="About NavAiEra"
        heading={
          <>
            Master AI and Data Science{" "}
            <span className="text-gradient">with Practitioners Who Build It.</span>
          </>
        }
        lead="Every course is taught by certified AI/ML professionals with hands-on industry experience — not instructors reading slides."
      />

      <section className="py-16 md:py-20">
        <div className="container-wrap mx-auto max-w-3xl">
          <p className="max-w-xl text-ink2">
            Combined, hands-on teaching experience across Python, ML, Deep Learning,
            NLP and Generative AI, backed by high learner satisfaction and certified,
            real-world AI/ML expertise behind every course.
          </p>

          {/* CURRENT ROLE */}
          <p className="mt-8 border-t border-line pt-6 text-sm font-semibold text-ink2">
            {roleTitle}
          </p>

          {/* TECH STACK */}
          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span
                key={s}
                className="rounded-full bg-bg-soft px-3.5 py-1.5 text-sm font-medium text-ink2"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/courses">Start learning</Button>
            <Button href="/contact" variant="ghost">
              Partner with Navaiera
            </Button>
          </div>
        </div>
      </section>

      {/* ABOUT NAVAIERA — grounded in concrete, navigable parts of the site rather
          than abstract mission-statement language. */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="container-wrap mx-auto max-w-3xl">
          <span className="text-[13px] font-bold uppercase tracking-widest text-ink2">
            About NavAiEra
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
            Most AI courses stop at theory.{" "}
            <span className="text-gradient">This one doesn&rsquo;t.</span>
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            NavAiEra Technologies is the studio built around that gap — teaching and
            consulting run by practitioners, so the curriculum never drifts from what
            actually works in production.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-md border border-line bg-surface p-5">
                <span className="grid h-10 w-10 place-items-center rounded-sm bg-brand-blue/10 text-brand-blue">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-bold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{p.description}</p>
                <Link
                  href={p.href}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue"
                >
                  {p.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to learn with a builder?"
        body="Explore the courses or speak with us about the right path."
        ctaLabel="Explore courses"
        ctaHref="/courses"
      />
    </>
  );
}
