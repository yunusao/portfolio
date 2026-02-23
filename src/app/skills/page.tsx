"use client";

import { motion } from "framer-motion";
import { getStackIcon } from "@/lib/stackIcons";
import type { Variants } from "framer-motion";

const SKILLS = [
  "Next.js",
  "TypeScript",
  "Tailwind",
  "CloudFlare",
  "Supabase",
  "Vercel",
  "JavaScript",
  "React",
  "HTML/CSS",
  "Node.js",
  "Express",
  "Git",
  "Docker",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Postman",
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function SkillsPage() {
  return (
    <div className="min-h-[100dvh] w-full bg-[#000000] text-white">
      {/* subtle ambient glow */}
      <div
        className="pointer-events-none fixed -top-52 -left-52 h-[420px] w-[420px] rounded-full blur-3xl md:-top-64 md:-left-64 md:h-[520px] md:w-[520px]"
        style={{ background: "rgba(103,231,251,.14)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-56 -right-56 h-[520px] w-[520px] rounded-full blur-3xl md:-bottom-72 md:-right-72 md:h-[640px] md:w-[640px]"
        style={{ background: "rgba(103,231,251,.10)" }}
      />

      <section className="min-h-[100dvh] px-6 pb-20 pt-24 sm:px-10 sm:pb-24 sm:pt-28 lg:px-24">
        <div className="mx-auto w-full max-w-6xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="text-xs tracking-widest text-white/70 sm:text-sm">
              TOOLKIT
            </div>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              SKILLS{" "}
              <span className="text-[#67e7fb] drop-shadow-[0_0_25px_rgba(103,231,251,.7)]">
                STACK_
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              The tools I use to ship modern, fast, and maintainable products.
            </p>
          </motion.div>

          {/* Skills Grid (staggered) */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-10 grid grid-cols-2 gap-6 sm:mt-14 sm:grid-cols-3 sm:gap-8 lg:grid-cols-5"
          >
            {SKILLS.map((tech) => {
              const Icon = getStackIcon(tech);

              return (
                <motion.div
                  key={tech}
                  variants={item}
                  className="group flex flex-col items-center gap-3"
                >
                  <div
                    className="
                      flex h-14 w-14 items-center justify-center
                      rounded-2xl
                      bg-white/5
                      ring-1 ring-white/10
                      transition
                      group-hover:bg-white/7
                      group-hover:ring-white/15
                      group-hover:shadow-[0_0_30px_rgba(103,231,251,.22)]
                      sm:h-16 sm:w-16
                    "
                  >
                    <Icon
                      size={30}
                      className="
                        text-white/70
                        transition
                        group-hover:text-[#67e7fb]
                        group-hover:drop-shadow-[0_0_18px_rgba(103,231,251,.85)]
                        group-hover:scale-110
                        sm:[&]:text-white/70
                      "
                    />
                  </div>

                  <div className="text-xs text-white/75 transition group-hover:text-white sm:text-sm">
                    {tech}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
