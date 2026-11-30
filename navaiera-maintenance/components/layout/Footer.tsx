import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { footerLinkGroups } from "@/constants/nav";
import { siteConfig, socialLinks } from "@/constants/site";
import { NewsletterForm } from "@/components/sections/NewsletterForm";

const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M23 12s0-3.5-.4-5.1a2.6 2.6 0 0 0-1.8-1.8C19.2 4.7 12 4.7 12 4.7s-7.2 0-8.8.4A2.6 2.6 0 0 0 1.4 6.9C1 8.5 1 12 1 12s0 3.5.4 5.1a2.6 2.6 0 0 0 1.8 1.8c1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4a2.6 2.6 0 0 0 1.8-1.8C23 15.5 23 12 23 12zM9.8 15.3V8.7l5.7 3.3z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-soft text-ink">
      <div className="container-wrap grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-flex items-center gap-2.5">
            <div className="relative h-[46px] w-[60px] shrink-0">
              <Image
                src="/brand/navaiera-emblem.png"
                alt="NavAiEra Technologies emblem"
                fill
                sizes="60px"
                className="object-contain"
              />
            </div>
            <span className="leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight">
                <span className="text-ink">Nav</span>
                <span
                  style={{
                    background: "linear-gradient(90deg, #B6985B 0%, #5F3CA7 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Ai
                </span>
                <span style={{ color: "#5F3CA7" }}>Era</span>
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-muted">
                <span className="h-px w-2.5 bg-line" />
                Technologies
                <span className="h-px w-2.5 bg-line" />
              </span>
              <span className="mt-1.5 block h-[3px] w-[104px] rounded-full bg-spectrum" />
              <span className="mt-1.5 block text-[8px] font-bold uppercase tracking-[0.14em] text-muted">
                Navigate the AI Era
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-[330px] text-sm text-muted">
            A Bangalore-based AI school and studio building the next generation of AI
            engineers through live, project-first learning.
          </p>
          <div className="mt-6">
            <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-wider">
              Get AI insights in your inbox
            </h4>
            <NewsletterForm />
          </div>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                {socialIcons[s.label]}
              </a>
            ))}
          </div>
        </div>

        {footerLinkGroups.map((group) => (
          <div key={group.title}>
            <h4 className="mb-3.5 text-[13px] font-semibold uppercase tracking-wider">
              {group.title}
            </h4>
            <ul className="grid gap-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-wrap flex flex-col items-start justify-between gap-4 border-t border-line py-5 text-[13px] text-muted sm:flex-row sm:items-center">
        <span className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {siteConfig.location}
        </span>
      </div>

      <div className="container-wrap flex flex-col items-start justify-between gap-2 border-t border-line py-5 text-[13px] text-muted sm:flex-row sm:items-center">
        <span>
          © {year} {siteConfig.legalName}. All rights reserved.
        </span>
        <span>{siteConfig.domainLabel}</span>
      </div>

      <div className="h-[7px] bg-spectrum" />
    </footer>
  );
}
