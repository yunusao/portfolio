"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function AnimatedIcon({
  href,
  children,
  label,
}: {
  href: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      whileHover={{
        scale: 1.15,
        y: -2,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="
        flex h-10 w-10 items-center justify-center
        text-white/70
        hover:text-[#67e7fb]
        transition
      "
      style={{
        filter: "drop-shadow(0 0 0px rgba(103,231,251,0))",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.filter =
          "drop-shadow(0 0 12px rgba(103,231,251,.6))")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.filter =
          "drop-shadow(0 0 0px rgba(103,231,251,0))")
      }
    >
      {children}
    </motion.a>
  );
}
