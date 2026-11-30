import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { AiNewsFeed } from "@/components/sections/AiNewsFeed";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from building AI systems — NavAiEra Technologies.",
  alternates: { canonical: "/blog" },
};

// Regenerates this page at most once a week, re-fetching fresh AI news each
// time. No database, no cron job, no setup required — Next.js handles the
// caching automatically. Change 604800 to 86400 (1 day) when ready for
// daily updates instead of weekly.
export const revalidate = 604800;

// Grounded in real work — not generic placeholder topics. Full posts are
// still being written; these are the confirmed first three.
const previews = [
  {
    tag: "GENERATIVE AI",
    title: "What I learned building a RAG customer-service agent for a car dealership",
    description:
      "Hybrid retrieval, trust scoring and fallback chains — what it actually took to make answers reliable.",
  },
  {
    tag: "PRODUCTION AI",
    title: "Inside an AI-powered product-matching platform",
    description:
      "Semantic search and LLM-assisted validation for matching retailer catalogs at scale.",
  },
  {
    tag: "TEACHING",
    title: "What actually makes a course \"project-first\"",
    description:
      "Why the structure of a project matters more than the number of lectures around it.",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        pill="Notes from the field"
        heading={
          <>
            Notes from{" "}
            <span className="text-gradient">building AI systems.</span>
          </>
        }
        lead="Practical writing for learners and teams working with modern AI systems."
      />

      <section className="py-16 md:py-20">
        <div className="container-wrap">
          <SectionHead
            eyebrow="Live"
            heading="AI updates from around the world"
            lead="Pulled automatically from arXiv, Hacker News and major AI research blogs — refreshed on a schedule, not written by us."
          />
          <AiNewsFeed />
        </div>
      </section>

      <section className="bg-bg-soft py-16 md:py-20">
        <div className="container-wrap">
          <SectionHead
            eyebrow="Coming soon"
            heading="Field notes are being prepared."
            lead="Real posts from real projects — not generic AI content."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previews.map((p) => (
              <article
                key={p.title}
                className="rounded-md border border-line bg-surface p-6 shadow-sm"
              >
                <span className="text-[11px] font-extrabold tracking-wider text-brand-purple">
                  {p.tag}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want practical AI updates?"
        body="Join the newsletter in the footer for new articles and course announcements."
        ctaLabel="Explore courses"
        ctaHref="/courses"
      />
    </>
  );
}
