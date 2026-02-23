"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import TypedText from "@/components/TypedText";


const ease = [0.16, 1, 0.3, 1] as const;

function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="text-xs tracking-widest text-white/70 sm:text-sm">{children}</div>;
}

/** Desktop snap section */
function DesktopSection({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative h-[100dvh] w-full snap-start snap-always">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center px-6 lg:px-20">
        {children}
      </div>
    </section>
  );
}

/** Mobile flow section */
function MobileSection({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative w-full px-6 py-16 sm:px-10">
      <div className="mx-auto w-full max-w-2xl">{children}</div>
    </section>
  );
}

function DesktopAbout() {
  // HERO title
  const heroTitleRef = useRef(null);
  const heroTitleInView = useInView(heroTitleRef, { once: true, amount: 0.7 });

  // Section titles
  const philTitleRef = useRef(null);
  const philTitleInView = useInView(philTitleRef, { once: true, amount: 0.6 });

  const buildTitleRef = useRef(null);
  const buildTitleInView = useInView(buildTitleRef, { once: true, amount: 0.6 });

  const timelineTitleRef = useRef(null);
  const timelineTitleInView = useInView(timelineTitleRef, { once: true, amount: 0.6 });

  const outsideTitleRef = useRef(null);
  const outsideTitleInView = useInView(outsideTitleRef, { once: true, amount: 0.6 });

    const problemsTitleRef = useRef(null);
    const problemsTitleInView = useInView(problemsTitleRef, { once: true, amount: 0.6 });

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#000000] text-white">
      {/* Ambient glows */}
      <div
        className="pointer-events-none fixed -top-64 -left-64 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.14)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-72 -right-72 h-[640px] w-[640px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.10)" }}
      />

      <div className="h-[100dvh] w-full snap-y snap-mandatory overflow-y-scroll scroll-smooth">
        {/* HERO */}
        <DesktopSection id="about-hero">
          <div className="relative w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="space-y-7"
            >
              <Kicker>ABOUT</Kicker>

              <motion.h1
                ref={heroTitleRef}
                initial={{ opacity: 0, y: 18 }}
                animate={heroTitleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease }}
                className="text-6xl font-semibold tracking-tight sm:text-7xl lg:text-8xl"
              >
                <TypedText
                  start={heroTitleInView}
                  speed={42}
                  cursor={false}
                  segments={[
                    {
                      text: "YUNUS",
                      className: "text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]",
                    },
                    { text: " " },
                    { text: "ABU-OSHAIBAH", className: "text-white" },
                    {
                      text: "_",
                      className: "text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]",
                    },
                  ]}
                />
              </motion.h1>

                <p className="max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                    I design and engineer web applications that feel effortless to use and solid under the hood.
                    Clean structure. Fast performance. Thoughtful UX.
                </p>

                <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2 text-sm text-white/70">
                    <span className="transition hover:text-[#67e7fb]">Full-Stack Engineering</span>
                    <span className="transition hover:text-[#67e7fb]">Systems Design</span>
                    <span className="transition hover:text-[#67e7fb]">Performance & UX</span>
                    <span className="transition hover:text-[#67e7fb]">Automation & Tooling</span>
                </div>
            </motion.div>
          </div>
        </DesktopSection>

        {/* PHILOSOPHY */}
        <DesktopSection id="philosophy">
          <div className="w-full max-w-4xl space-y-8">
            <Kicker>HOW I THINK</Kicker>

            <motion.h2
              ref={philTitleRef}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.6, once: true }}
              transition={{ duration: 0.6, ease }}
              className="text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              <TypedText
                start={philTitleInView}
                speed={44}
                cursor={false}
                segments={[
                  { text: "My ", className: "text-white" },
                  {
                    text: "Philosophy_",
                    className: "text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]",
                  },
                ]}
              />
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.6, once: false }}
              transition={{ duration: 0.6, ease }}
              className="space-y-5"
            >
              <p className="leading-relaxed text-white/80">
                I believe great software is invisible. It feels natural. It reduces friction. Users
                should not have to think about the tool. They should just get things done.
              </p>

              <p className="leading-relaxed text-white/80">
                I try to write code that reads clearly, scales cleanly, and stays maintainable. I
                care about the details: state flow, edge cases, accessibility, and performance.
              </p>

              <p className="leading-relaxed text-white/80">
                I build like an engineer and ship like a product person: fast iteration, tight
                feedback, and good defaults.
              </p>
            </motion.div>
          </div>
        </DesktopSection>

        {/* WHAT I'M BUILDING */}
        <DesktopSection id="building">
          <div className="w-full">
            <div className="grid w-full items-center gap-14 lg:grid-cols-[1fr_1fr]">
              <div className="space-y-6">
                <Kicker>RIGHT NOW</Kicker>

                <motion.h2
                  ref={buildTitleRef}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.6, once: true }}
                  transition={{ duration: 0.6, ease }}
                  className="text-4xl font-semibold tracking-tight sm:text-5xl"
                >
                  <TypedText
                    start={buildTitleInView}
                    speed={44}
                    cursor={false}
                    segments={[
                      { text: "What I am ", className: "text-white" },
                      {
                        text: "Building_",
                        className: "text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]",
                      },
                    ]}
                  />
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.6, ease }}
                  className="leading-relaxed text-white/80"
                >
                  I am focused on projects that combine strong visual design with real engineering
                  depth: clean data models, scalable structure, and smooth UX.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.6, ease }}
                  className="space-y-3 text-white/75"
                >
                </motion.div>
              </div>

              <div className="space-y-6">
                <Kicker>WHAT I CARE ABOUT</Kicker>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.6, ease }}
                  className="space-y-4 leading-relaxed text-white/80"
                >
                  <p>
                    <span className="text-[#67e7fb]">Performance:</span> fast load, smooth scroll,
                    responsive interactions.
                  </p>
                  <p>
                    <span className="text-[#67e7fb]">Structure:</span> modular code, clear
                    boundaries, predictable state.
                  </p>
                  <p>
                    <span className="text-[#67e7fb]">Polish:</span> micro-interactions, typography,
                    consistency across pages.
                  </p>
                  <p>
                    <span className="text-[#67e7fb]">Quality:</span> testability, debugging
                    discipline, good defaults.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </DesktopSection>

        {/* HOW I BUILD */}
        <DesktopSection id="how-i-build">
        <div className="w-full max-w-5xl space-y-10">
            <Kicker>PROCESS</Kicker>

            <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.6, once: true }}
            transition={{ duration: 0.6, ease }}
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
            >
            <span className="text-white">How I </span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]">
                Build_
            </span>
            </motion.h2>

            <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.6, once: false }}
            transition={{ duration: 0.6, ease }}
            className="grid gap-8 sm:grid-cols-2 text-white/80"
            >
            <div>
                <div className="font-medium text-white">{">"} Start with structure</div>
                <div className="text-white/70">
                I define data flow and component boundaries before focusing on visuals.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Build modular systems</div>
                <div className="text-white/70">
                Reusable components, predictable state, and clean separation of concerns.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Optimize deliberately</div>
                <div className="text-white/70">
                Improve performance, layout stability, and interaction timing once the core is stable.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Ship, then refine</div>
                <div className="text-white/70">
                I iterate quickly, gather feedback, and polish details without overengineering.
                </div>
            </div>
            </motion.div>
        </div>
        </DesktopSection>
        
        {/* PROBLEMS SOLVED */}
        <DesktopSection id="problems-solved">
          <div className="w-full max-w-5xl space-y-10">
            <Kicker>PROOF</Kicker>

            <motion.h2
              ref={problemsTitleRef}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.6, once: true }}
              transition={{ duration: 0.6, ease }}
              className="text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              <TypedText
                start={problemsTitleInView}
                speed={44}
                cursor={false}
                segments={[
                  { text: "Selected ", className: "text-white" },
                  {
                    text: "Problems I’ve Solved_",
                    className: "text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]",
                  },
                ]}
              />
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.6, once: false }}
              transition={{ duration: 0.6, ease }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {[
                {
                    title: "Legacy Refactoring & Frontend Re-Architecture",
                    body:
                    "Modernized outdated sites by rebuilding UI layers with scalable components, cleaner structure, and responsive layouts—while preserving core functionality.",
                },
                {
                    title: "External API Hardening & Resilient Data Fetching",
                    body:
                    "Handled blocked/403 responses and unreliable upstream data with safe fallbacks, graceful degradation, and UI states designed to fail softly instead of breaking.",
                },
                {
                    title: "Performance Engineering & UX Polish",
                    body:
                    "Improved perceived and real performance by optimizing loading behavior, animation timing, and layout stability so the interface feels fast, smooth, and intentional.",
                },
                {
                    title: "Maintainable Systems & Clean Boundaries",
                    body:
                    "Designed modular codebases with clear boundaries, predictable state flow, and reusable patterns that scale across pages and features without becoming fragile.",
                },
                ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-6
                             shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl"
                >
                  <div className="text-sm font-semibold text-white">
                    {">"} {item.title}
                  </div>
                  <div className="mt-2 text-sm leading-7 text-white/75">{item.body}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </DesktopSection>
      </div>
    </div>
  );
}

function MobileAbout() {
  // Scroll progress (page level)
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const scaleY = useTransform(progress, [0, 1], [0, 1]);

  // HERO typing
  const heroTitleRef = useRef(null);
  const heroTitleInView = useInView(heroTitleRef, { once: true, amount: 0.6 });

  function Card({
    kicker,
    title,
    children,
    id,
  }: {
    kicker: string;
    title: React.ReactNode;
    children: React.ReactNode;
    id: string;
  }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: false, amount: 0.35 });

    return (
      <section id={id} className="relative px-6 py-7 sm:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
          transition={{ duration: 0.55, ease }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl"
        >
          {/* glow */}
          <div
            className="pointer-events-none absolute -inset-24 opacity-70 blur-3xl"
            style={{ background: "rgba(103,231,251,.10)" }}
          />
          <div className="relative space-y-4">
            <div className="text-xs tracking-widest text-white/70">{kicker}</div>
            <div>{title}</div>
            <div className="text-sm leading-7 text-white/80">{children}</div>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-black text-white pb-24">
      {/* Ambient glows */}
      <div
        className="pointer-events-none fixed -top-52 -left-52 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.14)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-56 -right-56 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.10)" }}
      />

      {/* Progress rail */}
      <div className="pointer-events-none fixed right-3 top-24 z-50 hidden h-[55vh] w-[2px] rounded-full bg-white/10 sm:block">
        <motion.div
          className="w-full origin-top rounded-full bg-[#67e7fb] shadow-[0_0_14px_rgba(103,231,251,.75)]"
          style={{ scaleY }}
        />
      </div>

      {/* HERO */}
      <section id="about-hero" className="relative px-6 pt-24 pb-10 sm:px-10">
        <div className="space-y-5">
          <Kicker>ABOUT</Kicker>

          <motion.h1
            ref={heroTitleRef}
            initial={{ opacity: 0, y: 14 }}
            animate={heroTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease }}
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            <TypedText
              start={heroTitleInView}
              speed={42}
              cursor={false}
              segments={[
                {
                  text: "YUNUS",
                  className:
                    "text-[#67e7fb] drop-shadow-[0_0_26px_rgba(103,231,251,.6)]",
                },
                { text: " " },
                { text: "ABU-OSHAIBAH", className: "text-white" },
                {
                  text: "_",
                  className:
                    "text-[#67e7fb] drop-shadow-[0_0_26px_rgba(103,231,251,.6)]",
                },
              ]}
            />
          </motion.h1>

            <p className="text-sm leading-7 text-white/80">
                I design and engineer web applications that feel effortless to use and solid under the hood.
                Clean structure. Fast performance. Thoughtful UX.
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-white/70">
                <span className="transition hover:text-[#67e7fb]">Full-Stack Engineering</span>
                <span className="transition hover:text-[#67e7fb]">Systems Design</span>
                <span className="transition hover:text-[#67e7fb]">Performance & UX</span>
                <span className="transition hover:text-[#67e7fb]">Automation</span>
            </div>

          <div className="pt-2 text-xs text-white/55">Scroll to explore ↓</div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <Card
        id="philosophy"
        kicker="HOW I THINK"
        title={
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="text-white">My </span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]">
              Philosophy_
            </span>
          </h2>
        }
      >
        <>
          <p>
            I believe great software is invisible. It feels natural. It reduces friction.
            Users should not have to think about the tool.
          </p>
          <p>
            I write code that reads clearly, scales cleanly, and stays maintainable —
            paying attention to accessibility, performance, and edge cases.
          </p>
          <p>
            I build like an engineer and ship like a product person: fast iteration,
            tight feedback.
          </p>
        </>
      </Card>

      {/* BUILDING */}
      <Card
        id="building"
        kicker="RIGHT NOW"
        title={
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="text-white">What I am </span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]">
              Building_
            </span>
          </h2>
        }
      >
        <>
          <p>
            I’m focused on projects that combine strong visual design with real
            engineering depth: clean data models, scalable structure, and smooth UX.
          </p>

          <div className="pt-2 space-y-2">
            <p><span className="text-[#67e7fb]">Performance:</span> fast load, smooth interactions.</p>
            <p><span className="text-[#67e7fb]">Structure:</span> modular code, predictable state.</p>
            <p><span className="text-[#67e7fb]">Polish:</span> typography, consistency, micro-interactions.</p>
            <p><span className="text-[#67e7fb]">Quality:</span> testability and good defaults.</p>
          </div>
        </>
      </Card>

      {/* HOW I BUILD */}
        <Card
        id="how-i-build"
        kicker="PROCESS"
        title={
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="text-white">How I </span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]">
                Build_
            </span>
            </h2>
        }
        >
        <>
            <div className="space-y-4">
            <div>
                <div className="font-medium text-white">{">"} Start with structure</div>
                <div className="text-white/70">
                Define data flow and component boundaries before focusing on visuals.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Build modular systems</div>
                <div className="text-white/70">
                Reusable components and predictable state management.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Optimize deliberately</div>
                <div className="text-white/70">
                Improve performance and interaction polish once the core is stable.
                </div>
            </div>

            <div>
                <div className="font-medium text-white">{">"} Ship, then refine</div>
                <div className="text-white/70">
                Iterate quickly, gather feedback, and polish without overengineering.
                </div>
            </div>
            </div>
        </>
        </Card>
        
    {/* PROBLEMS SOLVED */}
      <Card
        id="problems-solved"
        kicker="PROOF"
        title={
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="text-white">Selected </span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_18px_rgba(103,231,251,.55)]">
              Problems I’ve Solved_
            </span>
          </h2>
        }
      >
        <>
          <div className="space-y-4">
            {[
            {
                title: "Legacy Refactoring & Frontend Re-Architecture",
                body:
                "Modernized outdated sites by rebuilding UI layers with scalable components, cleaner structure, and responsive layouts—while preserving core functionality.",
            },
            {
                title: "External API Hardening & Resilient Data Fetching",
                body:
                "Handled blocked/403 responses and unreliable upstream data with safe fallbacks, graceful degradation, and UI states designed to fail softly instead of breaking.",
            },
            {
                title: "Performance Engineering & UX Polish",
                body:
                "Improved perceived and real performance by optimizing loading behavior, animation timing, and layout stability so the interface feels fast, smooth, and intentional.",
            },
            {
                title: "Maintainable Systems & Clean Boundaries",
                body:
                "Designed modular codebases with clear boundaries, predictable state flow, and reusable patterns that scale across pages and features without becoming fragile.",
            },
            ].map((x) => (
              <div key={x.title}>
                <div className="font-medium text-white">{">"} {x.title}</div>
                <div className="text-white/70">{x.body}</div>
              </div>
            ))}
          </div>
        </>
      </Card>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <div className="md:hidden">
        <MobileAbout />
      </div>
      <div className="hidden md:block">
        <DesktopAbout />
      </div>
    </>
  );
}
