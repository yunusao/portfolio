"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

function titleFromPath(pathname: string) {
  if (pathname === "/") return "Home";
  const map: Record<string, string> = {
    "/projects": "Projects",
    "/skills": "Skills",
    "/about": "About",
    "/contact": "Contact",
  };

  if (map[pathname]) return map[pathname];

  // Handle dynamic project pages: /projects/[slug]
  if (pathname.startsWith("/projects/")) return "Project";

  // Fallback: make something readable
  const last = pathname.split("/").filter(Boolean).pop() || "Page";
  return last.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function RouteGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pageTitle = useMemo(() => titleFromPath(pathname), [pathname]);

  const [show, setShow] = useState(false);
  const [typed, setTyped] = useState("");
  const prevPathRef = useRef<string | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // First mount: don't play (your IntroGate can handle initial load)
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }

    // Route changed => play animation
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;

      // clear any running timers
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);

      setShow(true);
      setTyped("");

      let i = 0;
      const phrase = `${pageTitle}_`;
      const typeSpeedMs = 100;

      typingTimerRef.current = window.setInterval(() => {
        i += 1;
        setTyped(phrase.slice(0, i));

        if (i >= phrase.length) {
          if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);

          // hold then fade out
          hideTimerRef.current = window.setTimeout(() => {
            setShow(false);
          }, 350);
        }
      }, typeSpeedMs);
    }

    return () => {
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [pathname, pageTitle]);

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed left-0 top-0 z-[9999] grid h-[100dvh] w-[100vw] place-items-center overflow-hidden"
  style={{ background: "var(--brand-bg)" }}
  initial={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.45, ease: "easeInOut" }}
>
            {/* glow layer (behind) */}
            <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
              <div
                className="h-[600px] w-[600px] rounded-full blur-3xl"
                style={{ background: "rgba(103,231,251,.18)" }}
              />
            </div>


            {/* centered title */}
            <div className="px-6">
              <div className="text-4xl font-semibold tracking-tight sm:text-6xl">
                {/* This centers the TYPED word, not the whole prefix+word */}
                <div className="relative inline-block text-center">
                  <span className="text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.6)]">
                    {typed}
                  </span>

                  {/* prefix is positioned relative to the typed word */}
                  <span className="absolute right-full top-1/2 -translate-y-1/2 pr-2 text-white">
                    {">"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        )}
      </AnimatePresence>

      {children}
    </>
  );
}
