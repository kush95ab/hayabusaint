"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Tone = "paper" | "white" | "navy";

const tones: Record<Tone, { surface: string; muted: string; index: string }> = {
  paper: { surface: "bg-paper text-ink", muted: "text-muted", index: "text-navy" },
  white: { surface: "bg-white text-ink", muted: "text-muted", index: "text-navy" },
  navy: { surface: "bg-navy text-white on-navy", muted: "text-white/70", index: "text-gold" },
};

type SectionProps = {
  id?: string;
  index: string;
  label: string;
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  children: ReactNode;
};

/**
 * Numbered editorial section: a narrow label column (index + label + small
 * yellow rule) on the left and a wide content column on the right.
 * Collapses to a single column on mobile.
 */
export default function Section({
  id,
  index,
  label,
  kicker,
  title,
  intro,
  tone = "white",
  children,
}: SectionProps) {
  const t = tones[tone];

  return (
    <section id={id} className={t.surface}>
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <div className="flex items-baseline gap-4 lg:sticky lg:top-32 lg:block">
            <span className={`font-serif text-3xl tabular-nums leading-none ${t.index}`}>{index}</span>
            <span className={`eyebrow lg:mt-4 lg:block ${t.muted}`}>{label}</span>
            <span aria-hidden className="mt-5 hidden h-0.5 w-10 bg-gold lg:block" />
          </div>
        </div>

        <div className="lg:col-span-9">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {kicker && <p className={`eyebrow mb-4 ${t.muted}`}>{kicker}</p>}
            <h2 className="max-w-3xl font-serif text-4xl font-normal leading-[1.08] tracking-tight md:text-5xl lg:text-[3.5rem]">
              {title}
            </h2>
            {intro && (
              <p className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${t.muted}`}>{intro}</p>
            )}
          </motion.div>

          <div className="mt-12 md:mt-16">{children}</div>
        </div>
      </div>
    </section>
  );
}
