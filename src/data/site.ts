// Shared facts and page metadata, used by the pages and by the build (see vite.config.ts).
import { PROJECTS } from "./projects";

export const SITE_URL = "https://inas-soummar.vercel.app";
export const DEV_PORTFOLIO_URL = "https://code-forge-trjc-mu.vercel.app";
export const EMAIL = "inassoummar05@gmail.com";
export const AVAILABILITY = "Open to AI / Machine Learning / Data Science internships";

export type PageMeta = { path: string; title: string; description: string };

export const PAGES: PageMeta[] = [
  {
    path: "/",
    title: "Inas Soummar | AI & Data Science Engineering Student",
    description:
      "Final-year AI & Data Science engineering student at ESI-SBA. Projects in healthcare ML, multilingual RAG, computer vision, reinforcement learning and data pipelines. Open to internships.",
  },
  {
    path: "/projects",
    title: "Projects | Inas Soummar",
    description:
      "Selected AI, machine learning and data engineering projects by Inas Soummar, with results, limitations and source code.",
  },
  {
    path: "/certificates",
    title: "Certificates | Inas Soummar",
    description:
      "Certificates in computer vision, machine learning, data visualization and Spark from Kaggle, IBM and the University of Helsinki.",
  },
  {
    path: "/contact",
    title: "Contact | Inas Soummar",
    description:
      "Contact Inas Soummar, AI & Data Science engineering student open to AI, machine learning and data science internships.",
  },
  ...PROJECTS.map((p) => ({
    path: `/projects/${p.slug}`,
    title: `${p.title} | Inas Soummar`,
    description: p.description,
  })),
];

export function pageMeta(pathname: string): PageMeta | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGES.find((p) => p.path === path);
}
