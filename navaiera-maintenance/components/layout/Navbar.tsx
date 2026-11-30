"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { primaryNav } from "@/constants/nav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[rgb(var(--bg)/0.88)] backdrop-blur-lg">
      <div className="h-[7px] bg-spectrum" />
      <nav aria-label="Primary" className="container-wrap flex min-h-[76px] items-center justify-between gap-5">
        <Link href="/" aria-label="NavAiEra Technologies home" className="inline-flex items-center gap-2.5">
          <div className="relative h-[46px] w-[60px] shrink-0">
            <Image
              src="/brand/navaiera-emblem.png"
              alt="NavAiEra Technologies emblem"
              fill
              sizes="60px"
              className="object-contain"
              priority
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
            <span className="mt-1 block h-[2px] w-[92px] rounded-full bg-spectrum" />
            <span className="mt-1 block text-[7px] font-bold uppercase tracking-[0.13em] text-muted">
              Navigate the AI Era
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((entry) => {
            if (entry.type === "link") {
              return (
                <li key={entry.data.href}>
                  <Link
                    href={entry.data.href}
                    className="inline-flex items-center gap-1.5 rounded-sm px-3 py-2.5 text-sm font-bold text-muted transition-colors hover:bg-bg-soft hover:text-ink"
                  >
                    {entry.data.label}
                  </Link>
                </li>
              );
            }
            const { label, href, items } = entry.data;
            return (
              <li key={label} className="group relative">
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 rounded-sm px-3 py-2.5 text-sm font-bold text-muted transition-colors hover:bg-bg-soft hover:text-ink"
                >
                  {label}
                  <ChevronDown className="h-[15px] w-[15px] transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-[calc(100%+10px)] w-80 -translate-y-2 rounded-lg border border-line bg-surface p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-md p-2 hover:bg-bg-soft"
                    >
                      <span
                        className={`grid h-[38px] w-[38px] flex-none place-items-center rounded-sm text-white ${item.colorClass}`}
                      >
                        <item.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="leading-tight">
                        <b className="block text-sm">{item.label}</b>
                        <small className="mt-0.5 block text-[11.5px] text-muted">
                          {item.description}
                        </small>
                      </span>
                    </Link>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            className="grid h-10 w-10 place-items-center rounded-sm border border-line bg-surface text-ink lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {drawerOpen && (
        <div className="border-t border-line bg-bg px-6 pb-6 pt-3 lg:hidden">
          {primaryNav.map((entry) => {
            if (entry.type === "link") {
              return (
                <Link
                  key={entry.data.href}
                  href={entry.data.href}
                  className="flex items-center justify-between border-b border-line py-3 font-bold"
                  onClick={() => setDrawerOpen(false)}
                >
                  {entry.data.label}
                </Link>
              );
            }
            const { label, items } = entry.data;
            const isOpen = openGroup === label;
            return (
              <div key={label} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenGroup(isOpen ? null : label)}
                  className="flex w-full items-center justify-between py-3 text-left font-bold"
                >
                  {label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="grid gap-1 py-1 pb-3 pl-4">
                    {items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="py-2 text-sm text-muted"
                        onClick={() => setDrawerOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}
