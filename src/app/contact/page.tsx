"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check } from "lucide-react";
import TypedText from "@/components/TypedText";
import React from "react";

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

/** shared hook-ish state for email copy */
function useEmailCopy(email: string) {
  const [copied, setCopied] = React.useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  }

  return { copied, copyEmail };
}

function ContactHero({ compact }: { compact: boolean }) {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.7 });

  const email = "yunus03@gmail.com";
  const { copied, copyEmail } = useEmailCopy(email);

  return (
    <div className="relative w-full">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className={compact ? "space-y-5" : "space-y-7"}
      >
        <Kicker>CONTACT</Kicker>

        <motion.h1
          ref={titleRef}
          initial={{ opacity: 0, y: 18 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className={[
            "font-semibold tracking-tight",
            compact ? "text-4xl sm:text-5xl" : "text-6xl sm:text-7xl lg:text-8xl",
          ].join(" ")}
        >
          <TypedText
            start={titleInView}
            speed={44}
            cursor={false}
            segments={[
              { text: "LET'S ", className: "text-white" },
              {
                text: "CONNECT",
                className: "text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]",
              },
              {
                text: "_",
                className: "text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]",
              },
            ]}
          />
        </motion.h1>

        <p
          className={
            compact
              ? "text-sm leading-7 text-white/80"
              : "max-w-2xl text-base leading-7 text-white/80 sm:text-lg"
          }
        >
          If you want to collaborate, hire me, or talk about a project — the fastest way is email.
          I also respond on LinkedIn.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={`mailto:${email}`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-[#67e7fb]"
          >
            <Mail className="h-4 w-4" />
            Email me
            <ArrowUpRight className="h-4 w-4 opacity-70 transition group-hover:opacity-100" />
          </a>

          <button
            onClick={copyEmail}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-[#67e7fb]"
            aria-label="Copy email to clipboard"
          >
            {copied ? <Check className="h-4 w-4 text-[#67e7fb]" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy email"}
          </button>

          <div className="text-sm text-white/60">{email}</div>
        </div>
      </motion.div>
    </div>
  );
}

function ContactLinks({ compact }: { compact: boolean }) {
  const email = "yunus03@gmail.com";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.6, once: false }}
      transition={{ duration: 0.6, ease }}
      className="space-y-10"
    >
      <div className="space-y-3">
        <Kicker>FIND ME</Kicker>
        <h2
          className={
            compact
              ? "text-2xl font-semibold tracking-tight sm:text-3xl"
              : "text-4xl font-semibold tracking-tight sm:text-5xl"
          }
        >
          <span className="text-white">Online</span>{" "}
          <span className="text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]">
            Links_
          </span>
        </h2>
        <p className="max-w-2xl leading-relaxed text-white/75">
          Keep it simple: one click gets you to the right place.
        </p>
      </div>

      <div className={compact ? "grid gap-7 sm:grid-cols-2" : "grid gap-8 md:grid-cols-2"}>
        <a href="https://github.com/yunusao" target="_blank" rel="noreferrer" className="group flex items-start gap-4">
          <div className="mt-0.5">
            <Github className="h-5 w-5 text-white/80 transition group-hover:text-[#67e7fb]" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-semibold text-white">
              GitHub
              <ArrowUpRight className="h-4 w-4 opacity-60 transition group-hover:opacity-100" />
            </div>
            <div className="text-sm leading-relaxed text-white/70">Repos, commits, and builds.</div>
          </div>
        </a>

        <a
          href="https://linkedin.com/in/yunus-abu-oshaibah/"
          target="_blank"
          rel="noreferrer"
          className="group flex items-start gap-4"
        >
          <div className="mt-0.5">
            <Linkedin className="h-5 w-5 text-white/80 transition group-hover:text-[#67e7fb]" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-semibold text-white">
              LinkedIn
              <ArrowUpRight className="h-4 w-4 opacity-60 transition group-hover:opacity-100" />
            </div>
            <div className="text-sm leading-relaxed text-white/70">
              Best for professional messages and opportunities.
            </div>
          </div>
        </a>

        <a href={`mailto:${email}`} className="group flex items-start gap-4">
          <div className="mt-0.5">
            <Mail className="h-5 w-5 text-white/80 transition group-hover:text-[#67e7fb]" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-semibold text-white">
              Email
              <ArrowUpRight className="h-4 w-4 opacity-60 transition group-hover:opacity-100" />
            </div>
            <div className="text-sm leading-relaxed text-white/70">
              For collabs or anything serious: <span className="text-white/80">{email}</span>
            </div>
          </div>
        </a>

        <Link href="/projects" className="group flex items-start gap-4">
          <div className="mt-0.5">
            <ArrowUpRight className="h-5 w-5 text-white/80 transition group-hover:text-[#67e7fb]" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-semibold text-white">
              View my work
              <ArrowUpRight className="h-4 w-4 opacity-60 transition group-hover:opacity-100" />
            </div>
            <div className="text-sm leading-relaxed text-white/70">Jump back to projects.</div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}

function ContactClose({ compact }: { compact: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.6, once: false }}
      transition={{ duration: 0.6, ease }}
      className="space-y-6"
    >
      <Kicker>NOTE</Kicker>

      <h2
        className={
          compact
            ? "text-2xl font-semibold tracking-tight sm:text-3xl"
            : "text-4xl font-semibold tracking-tight sm:text-5xl"
        }
      >
        <span className="text-white">I reply</span>{" "}
        <span className="text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.6)]">fast_</span>
      </h2>

      <p className="leading-relaxed text-white/80">
        If you include a link, context, and what you’re trying to build, I can respond with clear next steps quickly.
      </p>

      <div className="text-sm text-white/65">
        Tip: “Here’s the goal + constraints + deadline” = instant clarity.
      </div>
    </motion.div>
  );
}

function DesktopContact() {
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

      <div
        data-scroll-container
        className="h-[100dvh] w-full snap-y snap-mandatory overflow-y-scroll scroll-smooth"
      >
        <DesktopSection id="contact-hero">
          <ContactHero compact={false} />
        </DesktopSection>

        <DesktopSection id="contact-links">
          <div className="w-full max-w-5xl">
            <ContactLinks compact={false} />
          </div>
        </DesktopSection>

        <DesktopSection id="contact-close">
          <div className="w-full max-w-4xl">
            <ContactClose compact={false} />
          </div>
        </DesktopSection>
      </div>
    </div>
  );
}

function MobileContact() {
  return (
    <div className="relative min-h-[100dvh] w-full bg-black text-white">
      {/* Ambient glows */}
      <div
        className="pointer-events-none fixed -top-52 -left-52 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.14)" }}
      />
      <div
        className="pointer-events-none fixed -bottom-56 -right-56 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "rgba(103,231,251,.10)" }}
      />

      <MobileSection id="contact">
        <ContactHero compact />
        <div className="mt-14">
          <ContactLinks compact />
        </div>
        <div className="mt-14">
          <ContactClose compact />
        </div>
      </MobileSection>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="md:hidden">
        <MobileContact />
      </div>
      <div className="hidden md:block">
        <DesktopContact />
      </div>
    </>
  );
}
