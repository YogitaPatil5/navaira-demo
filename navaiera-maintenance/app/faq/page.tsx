import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about NavAiEra courses and services.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "Do I need a coding background to start?",
    a: "It depends on the track. Python Programming starts from first principles. Machine Learning requires basic Python. Generative AI is easier with Python, ML and AI fundamentals, while Project-Based Learning works best after you know the basics.",
  },
  {
    q: "Are classes live or self-paced?",
    a: "Classes are live and cohort-based, run from Bangalore and online. You learn in a small group with direct mentorship and work through real builds together.",
  },
  {
    q: "What will I actually have at the end?",
    a: "You will have real working projects for your portfolio, plus the vocabulary and confidence to explain your decisions in interviews and on the job.",
  },
  {
    q: "Do you offer team or corporate programs?",
    a: "Yes. We provide corporate upskilling, Train-the-Trainer programs, AI consulting and done-for-you custom AI solutions.",
  },
  {
    q: "Is there a discount or payment plan?",
    a: "Early-bird pricing, one-on-one options and EMI may be available. Contact us before the cohort begins for current details.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        pill="Frequently asked questions"
        heading={
          <>
            Questions, <span className="text-gradient">answered.</span>
          </>
        }
        lead="Clear answers about prerequisites, teaching format, projects, corporate programs and enrollment."
      />

      <section className="py-16 md:py-20">
        <div className="container-wrap mx-auto max-w-3xl divide-y divide-line border-t border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {item.q}
                <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-brand-blue/10 text-brand-blue transition-transform group-open:rotate-45">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-3 pr-10 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Still have a question?"
        body="Send it to us and we will help you make a clear decision."
        ctaLabel="Contact us"
        ctaHref="/contact"
        alt
      />
    </>
  );
}
