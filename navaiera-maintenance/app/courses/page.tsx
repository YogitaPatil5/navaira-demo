import type { Metadata } from "next";
import { Video, Wrench, Briefcase, Clock } from "lucide-react";
import { CourseCard } from "@/components/sections/CourseCard";
import { ProgramsView } from "@/components/sections/ProgramsView";
import { Button } from "@/components/ui/Button";
import { courses } from "@/constants/courses";
import { coursePricing } from "@/constants/course-pricing";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Bangalore-based AI school and studio. Live classes, webinars, workshops and internships in Generative AI, Python, and Machine Learning.",
  alternates: { canonical: "/courses" },
};

// Order here must match the order of TAB_SLUGS below, and the Programs nav
// dropdown's hrefs (constants/nav.ts) — index N here = tab slug N there.
const TAB_SLUGS = ["live-classes", "webinars", "workshops", "internship"];

function ProgramComingSoon({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Video;
  title: string;
  description: string;
}) {
  return (
    <div className="grid place-items-center py-10 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-md bg-brand-blue/10 text-brand-blue">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-muted">{description}</p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-bg-soft px-4 py-2 text-sm font-semibold text-ink2">
        <Clock className="h-4 w-4" />
        Details coming soon
      </div>
      <div className="mt-5">
        <Button href="/contact" variant="ghost">
          Get notified
        </Button>
      </div>
    </div>
  );
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const foundIndex = TAB_SLUGS.indexOf(tab ?? "");
  const initialIndex = foundIndex >= 0 ? foundIndex : 0;

  const slides = [
    {
      label: "Live Classes",
      lead: "Every track, one throughline: build to understand. All our courses, taught live in small cohorts.",
      content: (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.slug}
              href={course.href}
              image={course.image}
              icon={course.icon}
              iconColorClass={course.colorClass}
              title={course.title}
              description={course.description}
              regular={coursePricing[course.title]?.regular}
              earlyBird={coursePricing[course.title]?.earlyBird}
              billing={coursePricing[course.title]?.billing}
            />
          ))}
        </div>
      ),
    },
    {
      label: "Webinars",
      lead: "Live sessions — coming soon.",
      content: (
        <ProgramComingSoon
          icon={Video}
          title="Live webinars"
          description="Short, focused live sessions on specific AI/ML topics."
        />
      ),
    },
    {
      label: "Workshops",
      lead: "Hands-on intensives — coming soon.",
      content: (
        <ProgramComingSoon
          icon={Wrench}
          title="Hands-on workshops"
          description="Intensive, single-session builds — pick a topic, show up, and leave with something working."
        />
      ),
    },
    {
      label: "Internship",
      lead: "Real-world project experience — coming soon.",
      content: (
        <ProgramComingSoon
          icon={Briefcase}
          title="Internship program"
          description="Real-world project experience, mentored by the team, for learners ready to go beyond coursework."
        />
      ),
    },
  ];

  return <ProgramsView key={tab ?? "live-classes"} slides={slides} initialIndex={initialIndex} />;
}
