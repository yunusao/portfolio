import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "var(--brand-bg)",
          surface: "var(--brand-surface)",
          surface2: "var(--brand-surface2)",
          ink: "var(--brand-ink)",
          muted: "var(--brand-muted)",
          border: "var(--brand-border)",
          cyan: "var(--brand-cyan)",
          cyan2: "var(--brand-cyan2)",
          glow: "var(--brand-glow)",
        },
      },
      boxShadow: {
        glow: "0 0 18px rgba(103,231,251,.35)",
        glowStrong: "0 0 30px rgba(103,231,251,.55)",
        soft: "0 10px 30px rgba(0,0,0,.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;
