import * as SI from "react-icons/si";
import { SiCoder } from "react-icons/si";
import type { IconType } from "react-icons";

// Non-SI icons (FontAwesome, etc.)
import { FaCloudflare, FaJava } from "react-icons/fa";
import { RiSupabaseFill } from "react-icons/ri";
import { Cloud } from "lucide-react";

/**
 * 1) Direct component mapping for icons that are NOT in Simple Icons.
 *    (This is where you put Fa*, Io*, Md*, etc.)
 */
const DIRECT_ICONS: Record<string, IconType> = {
  Java: FaJava,
  CloudFlare: FaCloudflare,
  Supabase: RiSupabaseFill,
};

/**
 * 2) Simple Icons mapping (string -> component name inside SI namespace)
 */
const SI_ICON_NAME_BY_TECH: Record<string, keyof typeof SI> = {
  // Web
  "Next.js": "SiNextdotjs",
  React: "SiReact",
  TypeScript: "SiTypescript",
  JavaScript: "SiJavascript",
  HTML: "SiHtml5",
  CSS: "SiCss3",
  "HTML/CSS": "SiHtml5",
  Tailwind: "SiTailwindcss",
  "Node.js": "SiNodedotjs",
  Express: "SiExpress",
  Git: "SiGit",
  Docker: "SiDocker",
  npm: "SiNpm",
  Vercel: "SiVercel",
  PostgreSQL: "SiPostgresql",
  Postgres: "SiPostgresql",
  SQL: "SiPostgresql",
  MySQL: "SiMysql",
  MongoDB: "SiMongodb",
  Postman: "SiPostman",

  // Java
  JUnit: "SiJunit5",
  IntelliJ: "SiIntellijidea",
  Eclipse: "SiEclipseche",
  Spring: "SiSpringboot",
  "Spring Boot": "SiSpringboot",

  // Python
  Python: "SiPython",
  Pandas: "SiPandas",
  NumPy: "SiNumpy",
  Plotly: "SiPlotly",
  PyCharm: "SiPycharm",
  Openpyxl: "SiPython",

  // QA
  Cypress: "SiCypress",

  // Other
  "C++": "SiCplusplus",
  C: "SiC",
  Qt: "SiQt",
  Bash: "SiGnubash",
};

export function getStackIcon(tech: string): IconType {
  // 1) Non-SI icons first
  const direct = DIRECT_ICONS[tech];
  if (direct) return direct;

  // 2) Then Simple Icons
  const siName = SI_ICON_NAME_BY_TECH[tech];
  const siIcon = siName ? (SI as any)[siName] : null;
  if (siIcon) return siIcon as IconType;

  // 3) Fallback
  return SiCoder;
}
