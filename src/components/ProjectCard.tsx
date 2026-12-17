import type { Project } from "@/content/profile";
import { Card } from "./Card";
import { ArrowUpRight } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { TagList } from "./Tag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card as="article" interactive className="flex flex-col overflow-hidden" data-reveal aria-labelledby={`${project.slug}-title`}>
      <div className="border-b border-border">
        <ProjectVisual kind={project.visual} />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="font-mono text-step--1 text-slate">
          {project.org} · {project.year}
        </p>
        <h3 id={`${project.slug}-title`} className="mt-2 text-step-2 font-semibold text-ink">
          {project.title}
        </h3>

        <dl className="mt-5 grid gap-4">
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">Problem</dt>
            <dd className="mt-1 text-slate">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">My role</dt>
            <dd className="mt-1 text-slate">{project.role}</dd>
          </div>
          <div>
            <dt className="text-step--1 font-semibold tracking-wide text-ink uppercase">Outcome</dt>
            <dd className="mt-1 text-slate">{project.outcome}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <TagList items={project.stack} label={`Stack for ${project.title}`} />
          {project.link ? (
            <a
              href={project.link.href}
              className="inline-flex items-center gap-1 text-step--1 font-medium text-accent-ink underline-offset-4 hover:underline"
              rel="noopener"
            >
              {project.link.label}
              <ArrowUpRight width={14} height={14} />
            </a>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
