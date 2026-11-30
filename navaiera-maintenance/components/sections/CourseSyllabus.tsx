import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { CurriculumBrowser } from "@/components/sections/CurriculumBrowser";
import { SyllabusCarousel } from "@/components/sections/SyllabusCarousel";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { courseWhyFeatures } from "@/constants/course-why";
import { priceBreakdown, formatINR } from "@/constants/course-pricing";
import { PricingTable } from "@/components/sections/PricingTable";
import type { CourseSyllabusData } from "@/types/course-syllabus";

// Matches the color assignment already used for each course elsewhere on
// the site (constants/courses.ts), just applied to the numbered badge here.
const COURSE_BADGE: Record<string, { number: string; colorClass: string }> = {
  "Generative AI": { number: "01", colorClass: "bg-brand-purple" },
  "Machine Learning": { number: "02", colorClass: "bg-brand-teal" },
  "Python Programming": { number: "03", colorClass: "bg-brand-blue" },
  "Data Science & Generative AI": { number: "04", colorClass: "bg-brand-green" },
  "Project-Based Learning": { number: "05", colorClass: "bg-brand-orange" },
};

export function CourseSyllabus({ data }: { data: CourseSyllabusData }) {
  const pricing = priceBreakdown(data.title);
  const badge = COURSE_BADGE[data.title] ?? { number: "01", colorClass: "bg-brand-blue" };
  const slides = [
    {
      label: "Overview",
      content: (
        <section>
          <Eyebrow>{data.overviewEyebrow}</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            {data.overviewHeading}
          </h2>
          <p className="mt-3 text-lg font-semibold text-ink2">{data.overviewLeadBold}</p>
          <p className="mt-3 text-muted">{data.overviewBody}</p>
          <ul className="mt-5 grid gap-3">
            {data.overviewBullets.map((b) => (
              <li key={b.label} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 flex-none text-brand-green" />
                <span className="text-sm text-muted">
                  <b className="text-ink">{b.label}</b> {b.body}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ),
    },
    {
      label: "Pricing",
      content: (
        <section>
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Lock in Early Bird pricing
          </h2>
          <p className="mt-3 text-muted">
            Early Bird pricing is available for a limited time — the Regular price applies
            once the current cohort fills up.
          </p>
          <div className="mt-6">
            <PricingTable
              number={badge.number}
              numberColorClass={badge.colorClass}
              courseName={data.title}
            />
          </div>
        </section>
      ),
    },
    {
      label: "What You'll Learn",
      content: (
        <section>
          <Eyebrow>Curriculum</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            What You Will Learn
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {data.learnPoints.map((lp) => (
              <div key={lp.title} className="rounded-md border border-line bg-bg-soft p-5">
                <div className="flex items-center gap-2.5 font-bold">
                  <lp.icon className="h-5 w-5 text-brand-blue" />
                  {lp.title}
                </div>
                <p className="mt-2 text-sm text-muted">{lp.description}</p>
              </div>
            ))}
          </div>
        </section>
      ),
    },
    {
      label: "Curriculum",
      content: (
        <section>
          <Eyebrow>Full Curriculum</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Course Curriculum
          </h2>
          <p className="mt-2 text-muted">
            {data.modules.length} modules — click a module to see what&rsquo;s inside.
          </p>
          <div className="mt-6">
            <CurriculumBrowser modules={data.modules} />
          </div>
          {data.curriculumNote && (
            <p className="mt-4 rounded-md bg-brand-blue/10 px-4 py-3 text-sm text-ink2">
              {data.curriculumNote}
            </p>
          )}
        </section>
      ),
    },
    {
      label: "Why This Course",
      content: (
        <section>
          <Eyebrow>Why This Course</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Depth over hype</h2>
          <p className="mt-2 text-muted">
            The same teaching philosophy across every NavAiEra course — explained simply, then
            taken all the way to the bottom.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {courseWhyFeatures.map((f) => (
              <div key={f.title} className="flex gap-3.5">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-sm bg-brand-blue/10 text-brand-blue">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ),
    },
    {
      label: "Skills",
      content: (
        <section>
          <Eyebrow>Tech Stack</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Skills You Will Acquire
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line bg-bg-soft px-3.5 py-1.5 text-sm font-medium text-ink2"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-navy py-14 text-white md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        <div className="container-wrap relative">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All Courses
          </Link>
          <div className="mt-4 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              {data.liveChip}
            </span>
          </div>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-tight">
            {data.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/75">{data.lead}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {data.heroStats.map((stat) => (
              <span key={stat.label} className="inline-flex items-center gap-2">
                <stat.icon className="h-4 w-4" />
                {stat.label}
              </span>
            ))}
          </div>

          {pricing && (
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-2xl font-bold text-white">
                {formatINR(pricing.earlyBird)}
                {pricing.billing === "monthly" && "/month"}
              </span>
              <span className="text-base text-white/50 line-through">
                {formatINR(pricing.regular)}
                {pricing.billing === "monthly" && "/month"}
              </span>
              <span className="rounded-full bg-brand-green/20 px-2.5 py-0.5 text-xs font-bold text-brand-green">
                Early Bird
              </span>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <EnrollButton course={data.title}>Enroll Now</EnrollButton>
            <Button href="/contact" variant="ghost" className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20">
              Talk to us
            </Button>
          </div>
        </div>
      </section>

      <div className="container-wrap grid gap-10 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        <div className="min-w-0">
          <SyllabusCarousel slides={slides} />
        </div>

        {/* ENQUIRY SIDEBAR */}
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-6 shadow-md">
            <h3 className="break-words font-display text-lg font-bold">Enquire About This Course</h3>
            <div className="mt-4">
              <EnquiryForm courseTitle={data.title} />
            </div>
          </div>
        </aside>
      </div>

      {/* FAQ */}
      <section className="bg-bg-soft py-16 md:py-20">
        <div className="container-wrap max-w-3xl">
          <Eyebrow>Got Questions?</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-line border-t border-line">
            {data.faqs.map((item) => (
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
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-16 md:py-20">
        <div className="container-wrap">
          <div className="relative overflow-hidden rounded-lg bg-brand-navy p-9 text-center text-white shadow-lg md:p-12">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{data.ctaHeading}</h2>
            <p className="mx-auto mt-2 max-w-lg text-white/75">{data.ctaBody}</p>
            <div className="mt-6 flex justify-center">
              <EnrollButton course={data.title}>Enroll in this course</EnrollButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-ink2 before:h-1 before:w-6 before:rounded-full before:bg-spectrum">
      {children}
    </span>
  );
}
