export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  repoUrl: string;
  liveUrl: string;
  highlights: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "retroboard",
    title: "RetroBoard",
    tagline: "Public sprint retros + admin management",
    stack: ["Next.js", "Fastify", "Postgres"],
    repoUrl: "https://github.com/cerinius/retro_board",
    liveUrl: "https://retro-board-zeta.vercel.app/",
    highlights: [
      "Admin-only product + retro management",
      "Retro by date with releases + sprint count",
      "Public boards with public comments",
    ],
    featured: true,
  },
  {
    slug: "allure",
    title: "Allure Hair & Makeup",
    tagline: "Marketing website built with Next.js and deployed on Vercel",
    stack: ["Next.js", "Vercel"],
    repoUrl: "https://github.com/cerinius/Allure",
    liveUrl: "https://allure-hair-and-makeup.vercel.app/",
    highlights: ["Component-based UI", "Responsive layout", "Production deployment"],
    featured: true,
  },
];
