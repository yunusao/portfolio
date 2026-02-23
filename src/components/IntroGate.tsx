"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function IntroGate({ children }: { children: React.ReactNode }) {
  const phrase = useMemo(() => "prod by yao_", []);
  const [visible, setVisible] = useState(true);
  const [text, setText] = useState("");

  useEffect(() => {
    // Play only once per tab session (remove this block if you want it EVERY refresh)
    const played = sessionStorage.getItem("intro_played");
    if (played === "1") {
      setVisible(false);
      return;
    }

    let i = 0;
    const typeSpeedMs = 55;

    const interval = window.setInterval(() => {
      i += 1;
      setText(phrase.slice(0, i));

      if (i >= phrase.length) {
        window.clearInterval(interval);

        // Hold a bit, then fade out
        window.setTimeout(() => {
          sessionStorage.setItem("intro_played", "1");
          setVisible(false);
        }, 550);
      }
    }, typeSpeedMs);

    return () => window.clearInterval(interval);
  }, [phrase]);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed inset-0 z-[9999] grid min-h-[100dvh] place-items-center overflow-hidden"
            style={{ background: "var(--brand-bg)" }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {/* glow layer (behind) */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div
                className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl"
                style={{ background: "rgba(103,231,251,.18)" }}
              />
              <div
                className="absolute -bottom-60 -right-60 h-[720px] w-[720px] rounded-full blur-3xl"
                style={{ background: "rgba(56,203,230,.12)" }}
              />
            </div>

            {/* centered content */}
            <div className="relative px-6 text-center">
              <div className="whitespace-nowrap text-4xl font-semibold tracking-tight sm:text-6xl">
                <span className="text-[#67e7fb] drop-shadow-[0_0_30px_rgba(103,231,251,.65)]">
                  {text}
                </span>
                <BlinkCursor show={text.length < phrase.length} />
              </div>

              <div className="mt-4 text-sm text-white/70">loading…</div>
            </div>
          </motion.div>

        )}
      </AnimatePresence>

      {/* Website content always mounted; overlay hides it */}
      {children}
    </>
  );
}

function BlinkCursor({ show }: { show: boolean }) {
  // If still typing, show cursor; otherwise it disappears after phrase completes
  if (!show) return null;

  return (
    <span className="ml-1 inline-block h-[1em] w-[0.12em] align-[-0.1em] bg-[#67e7fb] animate-pulse" />
  );
}
