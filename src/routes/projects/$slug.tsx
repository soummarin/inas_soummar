import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Inas Soummar` },
          { name: "description", content: loaderData.description },
        ]
      : [{ title: "Project | Inas Soummar" }],
  }),
  component: ProjectDetailPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div>
        <p className="label-mono text-primary mb-3">error · project not found</p>
        <h1 className="font-display text-3xl text-foreground">Project not found.</h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition focus-ring"
        >
          ← Back to projects
        </Link>
      </div>
    </div>
  ),
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();

  return (
    <div className="min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-5">
        {/* Back */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-12 group focus-ring"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
            All Projects
          </Link>
        </div>

        {/* Header */}
        <div>
          {/* Breadcrumb category */}
          <div className="accent-mono mb-5">{project.tag}</div>

          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight">
            {project.title}
          </h1>

          <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
            {project.stack.map((s, si) => (
              <span key={s} className="font-mono text-xs text-muted-foreground">
                {s}
                {si < project.stack.length - 1 && <span className="ml-3 text-border">·</span>}
              </span>
            ))}
          </div>

          {/* GitHub link */}
          <div className="mt-7">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200 focus-ring"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-14 h-px bg-border" />

        {/* Key Results — metric grid at top */}
        <div className="mb-14">
          <div className="accent-mono mb-6">Key Results</div>
          <ul className="space-y-4">
            {project.details.results.map((r, i) => (
              <li
                key={i}
                className="flex gap-4 items-start text-sm text-muted-foreground leading-relaxed"
              >
                <span className="text-primary font-mono text-xs mt-1 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Problem / Approach */}
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="accent-mono mb-5">Problem</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.details.problem}
            </p>
          </div>

          <div>
            <div className="accent-mono mb-5">Approach</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.details.approach}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
