import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/skills";

function Skills() {
  return (
    <section className="border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="skills"
          label="02. Skills"
          title="Technical skills"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 120} className="h-full">
              <div className="h-full rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent">
                <group.icon size={20} className="text-accent" />
                <h3 className="mt-4 text-sm font-semibold">{group.title}</h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-line px-2 py-1 font-mono text-xs text-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
