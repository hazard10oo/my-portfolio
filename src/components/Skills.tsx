import { skillGroups } from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="on-ink scroll-mt-[88px] bg-ink py-24 text-cream"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <p className="font-mono text-sm text-muted-dark">(03) Skills</p>
        <h2
          id="skills-title"
          className="mt-4 text-[40px] font-extrabold tracking-[-0.04em] sm:text-[64px]"
        >
          Tools I work with
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="border-b-[1.5px] border-lime pb-4 font-mono text-sm font-medium text-lime uppercase">
                {group.title} · {group.skills.length}
              </h3>
              <ul className="mt-4">
                {group.skills.map((skill, index) => (
                  <li
                    key={skill}
                    className="flex min-h-16 items-center justify-between gap-4 border-b border-line-dark text-[30px] font-bold tracking-tight"
                  >
                    {skill}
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
