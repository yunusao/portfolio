export type Project = {
  slug: string;
  title: string;
  image?: string;
  tagline: string;
  year: string;
  status: "In Progress" | "Completed";
  stack: string[];
  links?: {
    live?: string;
    github?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "brotherhood-elite",
    title: "Brotherhood Elite Website",
    image: "/projects/brotherhood-elite.png",
    tagline: "Modern sports academy site with a strong UX and scalable content sections.",
    year: "2026",
    status: "Completed",
    stack: ["Next.js", "TypeScript", "Tailwind", "CloudFlare", "Supabase", "Vercel"],
    links: {
      live: "https://www.brotherhoodelite.ca/",
      //github: "https://github.com/yunusao/brotherhood-elite",
    },
  },
  {
    slug: "sunnah-spot",
    title: "Sunnah Spot Website",
    image: "/projects/sunnah-spot.png",
    tagline: "Modern sports academy site with a strong UX and scalable content sections.",
    year: "2026",
    status: "In Progress",
    stack: ["Next.js", "TypeScript", "Tailwind", "CloudFlare", "Supabase", "Vercel"],
    links: {
      //live: "https://sunnahspot.netlify.app/",
      //github: "https://github.com/yunusao/sunnah-spot",
    },
  },
  {
    slug: "sds",
    title: "SDS Website",
    image: "/projects/sds.png",
    tagline: "Fan hub website with episodes, score tracking, and clean content navigation.",
    year: "2026",
    status: "In Progress",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Vercel"],
    links: {
      live: "https://sds-website-five.vercel.app/",
      //github: "https://github.com/yunusao/sds-website",
    },
  },
  {
    slug: "peaky-barbers",
    title: "Peaky Barbers Website",
    image: "/projects/peakybarbers.png",
    tagline: "Barbershop site with strong branding, mobile-first layout, and social integration.",
    year: "2026",
    status: "In Progress",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: {
      live: "",
      github: "",
    },
  },
  
];
