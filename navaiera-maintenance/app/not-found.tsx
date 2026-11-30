import Link from "next/link";
import { Home, BookOpen, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-wrap mx-auto max-w-lg text-center">
        <span className="font-display text-6xl font-extrabold text-gradient">404</span>
        <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">
          We couldn&rsquo;t find that page.
        </h1>
        <p className="mt-4 text-muted">
          The link may be out of date, or the page may have moved. Here are a few
          places to pick things back up.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[47px] items-center justify-center gap-2 rounded-sm bg-brand-navy px-5 text-[15px] font-bold text-white transition-all hover:shadow-md"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/courses"
            className="inline-flex min-h-[47px] items-center justify-center gap-2 rounded-sm border border-line bg-surface px-5 text-[15px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <BookOpen className="h-4 w-4" />
            Browse programs
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[47px] items-center justify-center gap-2 rounded-sm border border-line bg-surface px-5 text-[15px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <Mail className="h-4 w-4" />
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
