import Image from "next/image";
import Link from "next/link";
import AnimatedIcon from "@/components/AnimatedIcon";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

function DesktopHero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-20">
      {/* Left vertical email (desktop only) */}
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 md:block">
        <a
          className="text-xs tracking-widest text-brand-ink/70 transition hover:text-brand-cyan"
          href="mailto:yunus03@gmail.com"
        >
          yunus03@gmail.com
        </a>
      </div>

      {/* Right social rail (desktop only) */}
      <div className="fixed right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-6 md:flex lg:right-10">
        <AnimatedIcon href="https://github.com/yunusao" label="GitHub">
          <Github size={20} />
        </AnimatedIcon>

        <AnimatedIcon
          href="https://linkedin.com/in/yunus-abu-oshaibah/"
          label="LinkedIn"
        >
          <Linkedin size={20} />
        </AnimatedIcon>

        <AnimatedIcon href="mailto:yunus03@gmail.com" label="Email">
          <Mail size={20} />
        </AnimatedIcon>
      </div>

      {/* Main grid */}
      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl items-center">
        <div className="grid w-full items-center gap-10 sm:gap-14 lg:gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="space-y-7 sm:space-y-8">
            <div className="space-y-2">
              <div className="text-3xl text-brand-ink/70 sm:text-4xl">
                <span className="text-brand-cyan"></span> I am
              </div>

              <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl lg:whitespace-nowrap lg:text-7xl">
                <span className="text-brand-ink">{">"}</span>{" "}
                <span className="text-[#67e7fb]">Yunus</span>{" "}
                <span className="text-brand-ink">Abu-Oshaibah</span>
                <span className="text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.6)]">
                  _
                </span>
              </h1>

              <div className="text-sm font-medium text-brand-ink/75">
                Full-Stack Developer • UI/UX-minded
              </div>
            </div>

            <p className="max-w-xl text-base leading-7 text-brand-ink/75">
              I design and build end-to-end web applications from concept to
              deployment.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#67e7fb] transition hover:text-brand-cyan2"
              >
                View Projects <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/about"
                className="text-sm font-medium text-brand-ink/80 transition hover:text-brand-cyan"
              >
                About Me
              </Link>

              <Link
                href="/contact"
                className="text-sm font-medium text-brand-ink/80 transition hover:text-brand-cyan"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full max-w-[520px] justify-self-center lg:justify-self-end">
            <div className="relative w-full">
              <Image
                src="/brand/me.png"
                alt="Portrait"
                width={900}
                height={1200}
                priority
                className="h-auto w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileHero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-14 pt-10 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        {/* Name / intro */}
        <div className="space-y-3">
          <div className="text-2xl text-brand-ink/70">
            <span className="text-brand-cyan"></span> I am
          </div>

          <h1 className="text-4xl font-semibold tracking-tight">
            <span className="text-brand-ink">{">"}</span>{" "}
            <span className="text-[#67e7fb]">Yunus</span>{" "}
            <span className="text-brand-ink">Abu-Oshaibah</span>
            <span className="text-[#67e7fb] drop-shadow-[0_0_22px_rgba(103,231,251,.55)]">
              _
            </span>
          </h1>

          <div className="text-sm font-medium text-brand-ink/75">
            Full-Stack Developer • UI/UX-minded
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-brand-ink/75">
          I design and build end-to-end web applications from concept to
          deployment.
        </p>

        {/* CTAs */}
        <div className="mt-7 flex flex-col items-center gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#67e7fb] transition hover:text-brand-cyan2"
          >
            View Projects <ArrowUpRight size={16} />
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/about"
              className="text-sm font-medium text-brand-ink/80 transition hover:text-brand-cyan"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-brand-ink/80 transition hover:text-brand-cyan"
            >
              Contact
            </Link>
          </div>

          {/* Mobile socials */}
          <div className="mt-1 flex items-center gap-5">
            <a
              href="https://github.com/yunusao"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="text-brand-ink/75 transition hover:text-brand-cyan"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/yunus-abu-oshaibah/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="text-brand-ink/75 transition hover:text-brand-cyan"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:yunus03@gmail.com"
              aria-label="Email"
              className="text-brand-ink/75 transition hover:text-brand-cyan"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Email line (mobile) */}
          <a
            className="mt-2 text-xs tracking-widest text-brand-ink/60 transition hover:text-brand-cyan"
            href="mailto:yunus03@gmail.com"
          >
            yunus03@gmail.com
          </a>
        </div>

        {/* Image under content */}
        <div className="mx-auto mt-10 w-full max-w-[420px]">
          <Image
            src="/brand/me.png"
            alt="Portrait"
            width={900}
            height={1200}
            priority
            className="h-auto w-full object-contain drop-shadow-[0_16px_34px_rgba(0,0,0,.35)]"
          />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="md:hidden">
        <MobileHero />
      </div>
      <div className="hidden md:block">
        <DesktopHero />
      </div>
    </>
  );
}
