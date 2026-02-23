"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform, useInView } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { getStackIcon } from "@/lib/stackIcons";
import TypedText from "@/components/TypedText";

const ease = [0.16, 1, 0.3, 1] as const;

function ScrollHint() {
  return (
    <div className="mt-10 flex flex-col items-center gap-3 text-white/80">
      <div className="text-sm tracking-wide">Scroll</div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease }}
        className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]"
      >
        <ArrowDown size={22} />
      </motion.div>
    </div>
  );
}

/** Desktop full-screen section */
function DesktopSection({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <section id={id} className="relative h-screen w-full snap-start snap-always">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 lg:px-20">
        {children}
      </div>
    </section>
  );
}

/** Mobile normal-flow section */
function MobileSection({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <section id={id} className="relative w-full px-5 py-16 sm:px-6">
      <div className="mx-auto w-full max-w-2xl">{children}</div>
    </section>
  );
}

function TypedProjectTitle({ title }: { title: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <motion.h2
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease }}
      className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
    >
      <TypedText
        start={inView}
        speed={40}
        cursor={false}
        segments={[
          { text: "> ", className: "text-white" },
          {
            text: title,
            className: "text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.55)]",
          },
          {
            text: "_",
            className: "text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.55)]",
          },
        ]}
      />
    </motion.h2>
  );
}

function DesktopProjects() {
  const projects = PROJECTS;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ container: containerRef });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  const progressScaleX = useTransform(progress, [0, 1], [0, 1]);

  const [activeIndex, setActiveIndex] = useState(0);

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
  }, []);

  return (
    <div className="relative">
      {/* Progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-[#67e7fb] drop-shadow-[0_0_14px_rgba(103,231,251,.8)]"
        style={{ scaleX: progressScaleX }}
      />

      {/* Dot nav */}
      <div className="fixed right-6 top-1/2 z-[60] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {Array.from({ length: 1 + projects.length }).map((_, i) => (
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
        className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-[#000000] text-white"
        style={{ scrollbarWidth: "none" as any }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {/* HERO */}
        <DesktopSection id="my-work">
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
              transition={{ duration: 0.7, ease }}
              className="space-y-6"
            >
              <div className="text-sm tracking-widest text-white/70">SELECTED PROJECTS</div>

              <h1 className="text-6xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
                MY{" "}
                <span className="text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]">
                  WORK
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-7 text-white/75">
                Scroll through my project highlights.
              </p>

              <ScrollHint />
            </motion.div>
          </div>
        </DesktopSection>

        {/* PROJECT SECTIONS */}
        {projects.map((p) => (
          <DesktopSection key={p.slug} id={p.slug}>
            <div className="grid w-full items-center gap-24 lg:grid-cols-[1fr_1.8fr]">
              {/* Left */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: containerRef, amount: 0.55, once: false }}
                transition={{ duration: 0.65, ease }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <span className="text-white/80">{p.year}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-white/80">{p.status}</span>
                </div>

                <TypedProjectTitle title={p.title} />

                <p className="max-w-xl text-base leading-7 text-white/75">{p.tagline}</p>

                {/* STACK ICONS */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {p.stack.map((tech) => {
                    const Icon = getStackIcon(tech);
                    return (
                      <span
                        key={tech}
                        title={tech}
                        className="text-white/70 transition hover:text-[#67e7fb] hover:drop-shadow-[0_0_12px_rgba(103,231,251,.8)]"
                      >
                        <Icon size={28} />
                      </span>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  {p.links?.live ? (
                    <a
                      href={p.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#67e7fb] transition hover:text-[#67e7fb]"
                    >
                      Live <ArrowUpRight size={16} />
                    </a>
                  ) : null}

                  {p.links?.github ? (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-[#67e7fb]"
                    >
                      GitHub <ArrowUpRight size={16} />
                    </a>
                  ) : null}
                </div>
              </motion.div>

              {/* Right visual */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: containerRef, amount: 0.55, once: false }}
                transition={{ duration: 0.75, ease, delay: 0.05 }}
                className="relative"
              >
                <div
                  className="pointer-events-none absolute -inset-10 blur-3xl"
                  style={{ background: "rgba(103,231,251,.12)" }}
                />

                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-white/10">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </DesktopSection>
        ))}
      </div>
    </div>
  );
}

function MobileProjects() {
  const projects = PROJECTS;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const slides = Array.from(el.querySelectorAll("[data-slide]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (!visible) return;

        const idx = slides.findIndex((s) => s === visible.target);
        if (idx >= 0) setActiveIndex(idx);
      },
      { root: el, threshold: [0.55, 0.7, 0.85] }
    );

    slides.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const slides = [
    { type: "hero" as const },
    ...projects.map((p) => ({ type: "project" as const, project: p })),
  ];

  return (
    <div className="relative h-[100dvh] w-full bg-black text-white">
      {/* Swipe container */}
      <div
        ref={containerRef}
        className="h-[100dvh] w-full overflow-x-scroll overflow-y-hidden snap-x snap-mandatory scroll-smooth"
        style={{
          scrollbarWidth: "none" as any,
          overscrollBehaviorX: "contain",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        <div className="flex h-full w-max">
          {slides.map((s, i) => {
            if (s.type === "hero") {
              return (
                <section
                  key="hero"
                  data-slide
                  className="relative h-full w-[100vw] snap-start"
                >
                  <div className="relative flex h-full w-full items-center px-5 sm:px-6">
                    <div
                      className="pointer-events-none absolute -top-24 -left-24 h-[360px] w-[360px] rounded-full blur-3xl"
                      style={{ background: "rgba(103,231,251,.16)" }}
                    />
                    <div
                      className="pointer-events-none absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full blur-3xl"
                      style={{ background: "rgba(56,203,230,.10)" }}
                    />

                    <div className="max-w-[38rem] space-y-5">
                      <div className="text-xs tracking-widest text-white/70">
                        SELECTED PROJECTS
                      </div>

                      <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        MY{" "}
                        <span className="text-[#67e7fb] drop-shadow-[0_0_26px_rgba(103,231,251,.6)]">
                          WORK
                        </span>
                      </h1>

                      <p className="text-sm leading-7 text-white/75">
                        Swipe to browse my projects.
                      </p>

                      <div className="pt-2 flex items-center gap-2 text-white/70">
                        <span className="text-[#67e7fb]">←</span>
                        <span className="text-xs tracking-wide">Swipe</span>
                        <span className="text-[#67e7fb]">→</span>
                      </div>
                    </div>
                  </div>
                </section>
              );
            }

            const p = s.project;

            return (
              <section
                key={p.slug}
                data-slide
                className="relative h-full w-[100vw] snap-start"
              >
                <div className="mx-auto flex h-full w-full max-w-2xl flex-col justify-start pt-15 px-5 py-10 sm:px-6">
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 text-xs text-white/70">
                      <span className="text-white/80">{p.year}</span>
                      <span className="text-white/40">•</span>
                      <span className="text-white/80">{p.status}</span>
                    </div>

                    <h2 className="text-2xl font-semibold tracking-tight text-white">
                      <span className="text-white">{"> "}</span>
                      <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.5)]">
                        {p.title}
                      </span>
                      <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.5)]">
                        _
                      </span>
                    </h2>

                    <p className="text-sm leading-7 text-white/75">{p.tagline}</p>

                    {/* Visual */}
                    <div className="relative">
                      <div
                        className="pointer-events-none absolute -inset-8 blur-3xl"
                        style={{ background: "rgba(103,231,251,.10)" }}
                      />
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white/10">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {p.stack.map((tech) => {
                        const Icon = getStackIcon(tech);
                        return (
                          <span key={tech} title={tech} className="text-white/70">
                            <Icon size={22} />
                          </span>
                        );
                      })}
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      {p.links?.live ? (
                        <a
                          href={p.links.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#67e7fb] transition hover:text-[#67e7fb]"
                        >
                          Live <ArrowUpRight size={16} />
                        </a>
                      ) : null}

                      {p.links?.github ? (
                        <a
                          href={p.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-[#67e7fb]"
                        >
                          GitHub <ArrowUpRight size={16} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Bottom dots */}
      <div className="pointer-events-auto absolute bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              const el = containerRef.current;
              if (!el) return;
              const slideEls = Array.from(el.querySelectorAll("[data-slide]"));
              slideEls[i]?.scrollIntoView({ behavior: "smooth", inline: "start" });
            }}
            className={[
              "h-2 w-2 rounded-full transition",
              i === activeIndex
                ? "bg-[#67e7fb] shadow-[0_0_14px_rgba(103,231,251,.9)]"
                : "bg-white/30",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <div className="md:hidden">
        <MobileProjects />
      </div>
      <div className="hidden md:block">
        <DesktopProjects />
      </div>
    </>
  );
}
