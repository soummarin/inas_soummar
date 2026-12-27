import type { ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DemoVideo } from "@/components/portfolio/DemoVideo";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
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
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen pt-28 pb-24">
      <article className="mx-auto max-w-4xl px-5">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-12 group focus-ring"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
          All projects
        </Link>

        <header>
          <p className="accent-mono mb-5">
            {project.tag} · {project.year}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight">
            {project.title}
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {project.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((s) => (
              <li
                key={s}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-secondary border border-border text-foreground/90"
              >
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {project.demoUrl && <ProjectLink label="Live demo" url={project.demoUrl} />}
            {project.links.map((l) => (
              <ProjectLink key={l.url} {...l} />
            ))}
          </div>
        </header>

        {project.demo && (
          <DemoVideo
            key={project.slug}
            slug={project.slug}
            title={project.title}
            caption={project.demo}
          />
        )}

        <div className="my-14 h-px bg-border" />

        <div className="space-y-14">
          <Block title="Problem">
            <p className="text-base text-muted-foreground leading-relaxed">{project.problem}</p>
          </Block>

          {project.role && (
            <Block title="My role">
              <p className="text-base text-muted-foreground leading-relaxed">{project.role}</p>
            </Block>
          )}

          <Block title="Approach">
            <p className="text-base text-muted-foreground leading-relaxed">{project.approach}</p>
          </Block>

          <Block title="Architecture">
            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {project.architecture.map((step, i) => (
                <li
                  key={step}
                  className="rounded-lg border border-border bg-card p-4 text-sm text-foreground leading-snug"
                >
                  <span className="block font-mono text-xs text-primary mb-2">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Results">
            <BulletList items={project.results} />
          </Block>

          {project.images.length > 0 && (
            <Block title={project.slug === "deep-rl-dqn" ? "Figures" : "Screenshots and figures"}>
              <div className="space-y-8">
                {project.images.map((img) => (
                  <figure key={img.src}>
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl border border-border bg-white"
                    />
                    <figcaption className="mt-3 text-sm text-muted-foreground">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          )}

          <Block title="Limitations">
            <BulletList items={project.limitations} />
          </Block>
        </div>

        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group mt-16 pt-8 border-t border-border flex items-center justify-between gap-4 font-display text-2xl text-foreground hover:text-primary transition-colors focus-ring"
        >
          <span>
            <span className="label-mono block mb-2">Next project</span>
            {next.title}
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 group-hover:translate-x-1 transition-transform" />
        </Link>
      </article>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl text-foreground mb-4">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base text-muted-foreground leading-relaxed">
          <span className="text-primary shrink-0" aria-hidden="true">
            ▸
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectLink({ label, url }: { label: string; url: string }) {
  const Icon = url.includes("github.com") ? Github : ExternalLink;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200 focus-ring"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}
