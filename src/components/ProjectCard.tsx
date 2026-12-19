import { Code, ExternalLink, Image as ImageIcon } from "lucide-react";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-all hover:-translate-y-1 hover:border-accent motion-reduce:transform-none">
      {project.image ? (
        <img
          src={project.image}
          loading="lazy"
          alt={`Screenshot of ${project.title}`}
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="flex aspect-video flex-col items-center justify-center gap-2 border-b border-line bg-background/50 text-muted">
          <ImageIcon size={22} />
          <span className="font-mono text-xs">Screenshot coming soon</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {project.isPlaceholder && (
          <span className="mb-3 w-fit rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
            placeholder
          </span>
        )}

        <h3 className="font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-accent">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="mt-auto flex gap-3 pt-5">
          <a
            href={project.codeUrl}
            target={project.codeUrl.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <Code size={14} />
            Code
          </a>
          <a
            href={project.demoUrl}
            target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
