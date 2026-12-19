import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Highlight = {
  title: string;
  description: string;
};

const highlights: Highlight[] = [
  {
    title: "Passion",
    description: "Building web applications people enjoy using.",
  },
  {
    title: "Modern stack",
    description: "React, TypeScript and Tailwind CSS.",
  },
  {
    title: "Clean code",
    description: "Readable, maintainable and reusable components.",
  },
  {
    title: "Always learning",
    description: "Growing every week through building and reading.",
  },
];

function About() {
  return (
    <section className="border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="about" label="01. About" title="A bit about me" />

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Reveal
            className="space-y-4 text-sm leading-7 text-muted"
            delay={100}
          >
            <p>
              I'm a{" "}
              <strong className="text-text">Computer Science graduate</strong>{" "}
              from Egypt with a strong interest in frontend development. What
              draws me in is the moment an idea becomes a fast, polished
              interface that just works.
            </p>
            <p>
              I build with <strong className="text-text">React</strong>,{" "}
              <strong className="text-text">TypeScript</strong> and{" "}
              <strong className="text-text">Tailwind CSS</strong>. I care about
              writing clean, maintainable code that others can read and extend.
            </p>
            <p>
              I'm constantly learning and building to sharpen my skills, and my
              goal is to join a professional development team where I can
              contribute, learn from experienced engineers, and grow into a
              strong frontend developer.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <ul className="grid gap-3">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  className="rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent"
                >
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted">{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
