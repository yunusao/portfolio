"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export type ProjectFrontmatter = {
  title: string;
  tagline: string;
  year: string;
  status: string;
  stack: string[];
  links?: { live?: string; github?: string };
};

export type ProjectCardData = {
  slug: string;
  readingTimeText: string;
  frontmatter: ProjectFrontmatter;
};

function ScrollHint() {
  return (
    <div className="mt-10 flex flex-col items-center gap-3 text-white/80">
      <div className="text-sm tracking-wide">Scroll</div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]"
      >
        <ArrowDown size={22} />
      </motion.div>
    </div>
  );
}

function Section({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative h-screen w-full snap-start snap-always">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 lg:px-20">
        {children}
      </div>
    </section>
  );
}

export default function ProjectsShowcase({ projects }: { projects: ProjectCardData[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Progress bar for the scroll container
  const { scrollYProgress } = useScroll({ container: containerRef });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  const progressScaleX = useTransform(progress, [0, 1], [0, 1]);

  // Active section for dot nav
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionCount = useMemo(() => 1 + projects.length, [projects.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const sections = Array.from(el.querySelectorAll("section"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (!visible) return;
        const idx = sections.findIndex((s) => s === visible.target);
        if (idx >= 0) setActiveIndex(idx);
      },
      { root: el, threshold: [0.4, 0.6, 0.8] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [projects.length]);

  return (
    <div className="relative">
      {/* Progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-[#67e7fb] drop-shadow-[0_0_14px_rgba(103,231,251,.8)]"
        style={{ scaleX: progressScaleX }}
      />

      {/* Dot nav */}
      <div className="fixed right-6 top-1/2 z-[60] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {Array.from({ length: sectionCount }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to section ${i + 1}`}
            onClick={() => {
              const el = containerRef.current;
              if (!el) return;
              const sections = Array.from(el.querySelectorAll("section"));
              sections[i]?.scrollIntoView({ behavior: "smooth" });
            }}
            className={[
              "h-2.5 w-2.5 rounded-full transition",
              i === activeIndex
                ? "bg-[#67e7fb] shadow-[0_0_14px_rgba(103,231,251,.9)]"
                : "bg-white/30 hover:bg-white/55",
            ].join(" ")}
          />
        ))}
      </div>

      {/* Scroll container */}
      <div
        ref={containerRef}
        className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {/* HERO */}
        <Section id="my-work">
          <div className="relative w-full">
            <div
              className="pointer-events-none absolute -top-44 -left-40 h-[520px] w-[520px] rounded-full blur-3xl"
              style={{ background: "rgba(103,231,251,.16)" }}
            />
            <div
              className="pointer-events-none absolute -bottom-52 -right-52 h-[620px] w-[620px] rounded-full blur-3xl"
              style={{ background: "rgba(56,203,230,.10)" }}
            />

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="text-white/70 text-sm tracking-widest">
                SELECTED PROJECTS
              </div>

              <h1 className="text-6xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
                MY{" "}
                <span className="text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]">
                  WORK
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-7 text-white/75">
                Scroll through full-screen highlights. Each section is a project
                snapshot with the key idea, stack, and links.
              </p>

              <ScrollHint />
            </motion.div>
          </div>
        </Section>

        {/* PROJECT SECTIONS */}
        {projects.map((p) => {
          const fm = p.frontmatter;
          const href = `/projects/${p.slug}`;

          return (
            <Section key={p.slug} id={p.slug}>
              <div className="grid w-full items-center gap-24 lg:grid-cols-2">
                {/* Text */}
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: containerRef, amount: 0.55, once: false }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    <span className="text-white/80">{fm.year}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/80">{fm.status}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/70">{p.readingTimeText}</span>
                  </div>

                  <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    <span className="text-white">{"> "}</span>
                    <span className="text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.55)]">
                      {fm.title}
                    </span>
                  </h2>

                  <p className="max-w-xl text-base leading-7 text-white/75">
                    {fm.tagline}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {fm.stack.slice(0, 10).map((s) => (
                      <span
                        key={s}
                        className="text-sm text-white/70 hover:text-[#67e7fb] transition"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#67e7fb] hover:text-white transition"
                    >
                      View Case Study <ArrowUpRight size={16} />
                    </Link>

                    {fm.links?.live ? (
                      <a
                        href={fm.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-[#67e7fb] transition"
                      >
                        Live <ArrowUpRight size={16} />
                      </a>
                    ) : null}

                    {fm.links?.github ? (
                      <a
                        href={fm.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-[#67e7fb] transition"
                      >
                        GitHub <ArrowUpRight size={16} />
                      </a>
                    ) : null}
                  </div>
                </motion.div>

                {/* Visual */}
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: containerRef, amount: 0.55, once: false }}
                  transition={{ duration: 0.75, ease: "easeOut", delay: 0.05 }}
                  className="relative"
                >
                  <div
                    className="pointer-events-none absolute -inset-10 blur-3xl"
                    style={{ background: "rgba(103,231,251,.12)" }}
                  />

                  <div className="relative aspect-[16/10] w-full rounded-3xl bg-white/10">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                    <div className="absolute left-6 top-6 text-xs text-white/70">
                      {fm.title}
                    </div>
                    <div className="absolute bottom-6 left-6 text-xs text-white/70">
                      Scroll to continue
                    </div>
                  </div>
                </motion.div>
              </div>
            </Section>
          );
        })}
      </div>
    </div>
  );
}
