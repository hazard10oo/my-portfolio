import { ArrowRight, MapPin } from "lucide-react";

type CodeLine = {
  key: string;
  value: string;
  color: string;
  keyColor?: string;
};

const codeLines: CodeLine[] = [
  { key: "name", value: '"Mohamed Salah"', color: "text-amber-300" },
  { key: "role", value: '"Frontend Developer"', color: "text-amber-300" },
  {
    key: "stack",
    value: '["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind"]',
    color: "text-amber-300",
  },
  { key: "focus", value: '"clean, accessible UI"', color: "text-amber-300" },
  { key: "learning", value: "true", color: "text-violet-400" },
  {
    key: "openToWork",
    value: "true",
    color: "text-violet-400",
    keyColor: "text-accent",
  },
];

function Hero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-size-[3.5rem_3.5rem] opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
            <span className="size-2 rounded-full bg-accent" />
            Open to work ·
            <MapPin size={12} />
            Egypt
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
            Hi, I'm <span className="text-accent">Mohamed Salah</span>
          </h1>

          <p className="mt-4 max-w-md text-lg">
            Junior Frontend Developer specializing in React.
          </p>

          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            I enjoy turning ideas into modern, responsive and user-friendly web
            applications, with clean code and attention to every detail of the
            interface.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              View My Projects
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="rounded-md border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="w-full max-w-md min-w-0 justify-self-center rounded-xl border border-line bg-surface font-mono text-xs shadow-2xl shadow-black/40 sm:text-sm lg:justify-self-end">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="ml-2 text-muted">developer.ts</span>
          </div>

          <div className="p-5 leading-7">
            <p>
              <span className="text-violet-400">const</span> developer = {"{"}
            </p>
            {codeLines.map((line) => (
              <p key={line.key} className="pl-5">
                <span className={line.keyColor}>{line.key}</span>:{" "}
                <span className={line.color}>{line.value}</span>,
              </p>
            ))}
            <p className="flex items-center gap-2">
              {"};"}
              <span className="h-4 w-2 animate-blink bg-accent" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
