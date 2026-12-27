import { useRef } from "react";
import { useReveal } from "../hooks/useReveal";
import { gsap, useGSAP } from "../lib/gsap";
import { skillGroups } from "../data/skills";

function Skills() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: "[data-grid]",
          start: "top 85%",
          once: true,
        };

        gsap.from("[data-column]", {
          y: 60,
          autoAlpha: 0,
          stagger: 0.15,
          scrollTrigger: trigger,
        });
        gsap.from("[data-line]", {
          scaleX: 0,
          transformOrigin: "left",
          stagger: 0.05,
          duration: 0.8,
          delay: 0.3,
          scrollTrigger: trigger,
        });
        gsap.to("h2", {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-title"
      className="on-ink scroll-mt-[88px] bg-ink py-24 text-cream"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <p data-reveal className="font-mono text-sm text-muted-dark">
          (03) Skills
        </p>
        <h2
          data-reveal
          id="skills-title"
          className="mt-4 text-[40px] font-extrabold tracking-[-0.04em] sm:text-[64px]"
        >
          Tools I work with
        </h2>

        <div data-grid className="mt-12 grid gap-12 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div data-column key={group.title}>
              <h3 className="border-b-[1.5px] border-lime pb-4 font-mono text-sm font-medium text-lime uppercase">
                {group.title} · {group.skills.length}
              </h3>
              <ul className="mt-4">
                {group.skills.map((skill, index) => (
                  <li
                    key={skill}
                    className="flex min-h-16 items-center justify-between gap-4 relative text-[30px] font-bold tracking-tight"
                  >
                    {skill}
                    <span
                      data-line
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-line-dark"
                    />
                    <span
                      aria-hidden="true"
                      className="font-mono text-[13px] text-muted-dark"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
