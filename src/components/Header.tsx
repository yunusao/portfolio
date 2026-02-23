// src/components/Header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const linkClass =
  "text-white/80 transition hover:text-[#67e7fb] hover:drop-shadow-[0_0_12px_rgba(103,231,251,.7)]";

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block w-full rounded-lg px-4 py-3 text-base font-medium text-white/85 transition hover:bg-white/5 hover:text-[#67e7fb]"
    >
      {children}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  // Hide-on-scroll
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const tickingRef = useRef(false);

  // Close on Escape
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Prevent body scroll while menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Hide header when scrolling down, show when scrolling up
  useEffect(() => {
    // If menu open, keep header visible and don't react to scroll.
    if (open) {
      setHidden(false);
      return;
    }

    const scroller =
      (document.querySelector("[data-scroll-container]") as HTMLElement | null) ??
      window;

    const getY = () => {
      if (scroller === window) return window.scrollY || 0;
      return (scroller as HTMLElement).scrollTop || 0;
    };

    lastYRef.current = getY();

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      // RAF = smoother + avoids spamming setState
      requestAnimationFrame(() => {
        const y = getY();
        const last = lastYRef.current;
        const delta = y - last;

        // small threshold to prevent flicker
        const THRESHOLD = 8;

        if (Math.abs(delta) > THRESHOLD) {
          // near top => always show
          if (y < 24) setHidden(false);
          else setHidden(delta > 0); // down => hide, up => show

          lastYRef.current = y;
        }

        tickingRef.current = false;
      });
    };

    (scroller as any).addEventListener("scroll", onScroll, { passive: true });
    return () => {
      (scroller as any).removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <header
      className={[
        "sticky top-0 z-50 bg-brand-bg transition-transform duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo (UNCHANGED) */}
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <div className="flex items-center translate-y-[2px]">
            <Image
              src="/brand/logo1.png"
              alt="Prod by Yao"
              width={500}
              height={120}
              priority
              className="h-[30px] w-auto"
            />
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
          <Link href="/about" className={linkClass}>
            About
          </Link>
          <Link href="/projects" className={linkClass}>
            Projects
          </Link>
          <Link href="/skills" className={linkClass}>
            Skills
          </Link>
          <Link href="/contact" className={linkClass}>
            Contact
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition hover:bg-white/5 hover:text-[#67e7fb]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Animated mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />

            {/* Panel */}
            <motion.div
              key="panel-wrap"
              className="absolute left-0 right-0 z-50 md:hidden"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mx-4 rounded-2xl border border-white/10 bg-brand-bg/95 p-2 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur">
                <MobileNavLink href="/projects" onClick={() => setOpen(false)}>
                  Projects
                </MobileNavLink>
                <MobileNavLink href="/skills" onClick={() => setOpen(false)}>
                  Skills
                </MobileNavLink>
                <MobileNavLink href="/about" onClick={() => setOpen(false)}>
                  About
                </MobileNavLink>
                <MobileNavLink href="/contact" onClick={() => setOpen(false)}>
                  Contact
                </MobileNavLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
