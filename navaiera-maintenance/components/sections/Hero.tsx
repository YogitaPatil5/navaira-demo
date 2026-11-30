"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const orbs = [
  { className: "left-[-80px] top-[-60px] h-72 w-72 bg-brand-blue/25" },
  { className: "right-[-100px] top-1/3 h-96 w-96 bg-brand-purple/20" },
  { className: "bottom-[-100px] left-1/3 h-80 w-80 bg-brand-teal/20" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {orbs.map((orb, i) => (
          <span
            key={i}
            className={`absolute rounded-full blur-3xl ${orb.className}`}
          />
        ))}
      </div>

      <div className="container-wrap relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            Navigate the AI Era &bull; Learn &bull; Grow &bull; Succeed
          </span>

          <h1 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.08] tracking-tight">
            Learn to build the
            <br />
            <span className="text-gradient">future with AI</span>
          </h1>

          <p className="mt-5 max-w-xl text-[clamp(1rem,1.5vw,1.19rem)] text-muted">
            NavAiEra Technologies is where curious minds become AI engineers. Live
            cohorts, practitioner mentors, and project-first learning across
            Generative AI, Machine Learning and Python.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">
              Enroll Now
              <ArrowRight className="h-[18px] w-[18px]" />
            </Button>
            <Button href="/courses" variant="ghost">
              Explore Courses
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="hero-figure relative mx-auto aspect-[820/547] w-full max-w-[560px] overflow-hidden rounded-lg shadow-lg"
        >
          <Image
            src="/images/hero-figure.jpg"
            alt="NavAiEra — Learn, Grow, Innovate, Succeed. Navigate the AI Era."
            fill
            priority
            className="object-cover"
            sizes="(min-width: 768px) 560px, 90vw"
          />
          <span aria-hidden className="hf-glow" />
          <span aria-hidden className="hf-shine" />
          <span aria-hidden className="hf-particles">
            <i style={{ left: "37%", top: "44%", color: "#7A45D1", animationDelay: "0s" }} />
            <i style={{ left: "62%", top: "41%", color: "#2563C9", animationDelay: "1.1s" }} />
            <i style={{ left: "45%", top: "48%", color: "#0FA3A3", animationDelay: "2.2s" }} />
            <i style={{ left: "58%", top: "47%", color: "#F5793B", animationDelay: "1.7s" }} />
            <i style={{ left: "34%", top: "38%", color: "#23B26D", animationDelay: "3s" }} />
            <i style={{ left: "66%", top: "35%", color: "#F2B705", animationDelay: "2.6s" }} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
