import { ExternalLink, Github, Play, Smartphone, Globe } from "lucide-react";
import { projects } from "../data/resume";
import type { ProjectLink } from "../data/resume";

function LinkIcon({ type }: { type: ProjectLink["type"] }) {
  switch (type) {
    case "github":
      return <Github size={14} />;
    case "store":
      return <Smartphone size={14} />;
    case "demo":
      return <Globe size={14} />;
    default:
      return <ExternalLink size={14} />;
  }
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding bg-section-alt">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Projects
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            From AgTech platforms and IoT locker systems to multi-tenant SaaS — here are
            the products I&apos;ve helped build and ship.
          </p>
        </div>

        <div className="mb-12 grid gap-6 lg:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.name} project={project} large />
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  large = false,
}: {
  project: (typeof projects)[0];
  large?: boolean;
}) {
  const activeLinks = project.links?.filter((l) => l.url !== "#") ?? [];
  const pendingLinks = project.links?.filter((l) => l.url === "#") ?? [];

  return (
    <article
      className={`glass group flex flex-col rounded-2xl p-6 transition hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${
        large ? "lg:p-8" : ""
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-accent">
            {project.company}
          </p>
          <h3
            className={`font-display font-bold text-heading ${
              large ? "text-2xl" : "text-lg"
            }`}
          >
            {project.name}
          </h3>
          <p className="text-sm text-muted">{project.role}</p>
        </div>
        {project.name === "Agronomics" && (
          <div className="rounded-lg bg-accent/15 p-2 text-accent">
            <Play size={18} />
          </div>
        )}
      </div>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100/80 px-2 py-0.5 text-xs text-muted dark:bg-white/5 dark:text-slate-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <ul className="mb-5 space-y-1.5">
        {project.highlights.slice(0, large ? 4 : 2).map((h) => (
          <li key={h} className="flex gap-2 text-xs text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
            {h}
          </li>
        ))}
      </ul>

      {(activeLinks.length > 0 || pendingLinks.length > 0) && (
        <div className="flex flex-wrap gap-2 border-t border-theme pt-4">
          {activeLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent-light transition hover:bg-accent/25"
            >
              <LinkIcon type={link.type} />
              {link.label}
            </a>
          ))}
          {pendingLinks.map((link) => (
            <span
              key={link.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-theme px-3 py-1.5 text-xs text-muted"
              title="Link coming soon"
            >
              <LinkIcon type={link.type} />
              {link.label}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
