import { useRef } from "react";
import { useCursorPreview } from "../hooks/useCursorPreview";
import { useReveal } from "../hooks/useReveal";
import { gsap, useGSAP } from "../lib/gsap";
import { projects } from "../data/projects";

function Work() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useCursorPreview(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("li", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.12,
          clearProps: "all",
          scrollTrigger: { trigger: "ul", start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1440px] scroll-mt-[88px] px-6 py-24 lg:px-16"
    >
      <p data-reveal className="font-mono text-sm text-muted">
        (01) Work
      </p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2
          data-reveal
          id="work-title"
          className="text-[40px] font-extrabold tracking-[-0.04em] sm:text-[56px]"
        >
          Selected work
        </h2>
        <p className="font-mono text-sm text-muted">
          ({projects.length} projects)
        </p>
      </div>

      <ul className="mt-10">
        {projects.map((project, index) => (
          <li
            key={project.id}
            data-image={project.image}
            className="group relative grid gap-4 border-b border-ink/20 px-4 py-8 transition-colors duration-300 has-focus-visible:rounded-[20px] has-focus-visible:bg-ink has-focus-visible:text-cream hover:rounded-[20px] hover:bg-ink hover:text-cream sm:px-7 lg:min-h-[176px] lg:grid-cols-[76px_1fr_1fr_64px] lg:items-center"
          >
            <span className="font-mono text-sm">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="text-[36px] leading-tight font-extrabold tracking-[-0.04em] sm:text-[44px] xl:text-[58px]">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="after:absolute after:inset-0"
              >
                {project.title}
              </a>
            </h3>

            <div>
              <p className="opacity-80">{project.description}</p>
              <p className="mt-2 font-mono text-[13px] opacity-80">
                {project.tags.join(" · ")}
              </p>
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} code on GitHub`}
                className="relative z-10 inline-flex min-h-11 items-center font-bold underline group-has-focus-visible:outline-lime group-hover:outline-lime"
              >
                Code
              </a>
              {project.image && (
                <img
                  src={project.image}
                  alt=""
                  width={300}
                  height={190}
                  loading="lazy"
                  className="mt-2 hidden aspect-[300/190] w-full max-w-[300px] rounded-xl object-cover pointer-coarse:block"
                />
              )}
            </div>

            <span
              aria-hidden="true"
              className="flex size-16 items-center justify-center rounded-full border-[1.5px] border-current text-xl group-has-focus-visible:border-lime group-has-focus-visible:bg-lime group-has-focus-visible:text-night group-hover:border-lime group-hover:bg-lime group-hover:text-night"
            >
              ↗
            </span>
          </li>
        ))}
      </ul>

      <div
        data-preview
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-30 h-[190px] w-[300px] overflow-hidden rounded-xl border-[6px] border-cream bg-ink shadow-2xl"
      >
        <img
          alt=""
          width={300}
          height={190}
          className="size-full object-cover"
        />
      </div>
    </section>
  );
}

export default Work;
