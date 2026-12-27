const highlights = [
  {
    title: "Passion",
    description: "Building web applications people enjoy using.",
  },
  { title: "Modern stack", description: "React, TypeScript and Tailwind CSS." },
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
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1440px] scroll-mt-[88px] px-6 py-24 lg:px-16"
    >
      <p className="font-mono text-sm text-muted">(02) About</p>

      <h2
        id="about-title"
        className="mt-6 max-w-[1180px] text-[32px] leading-[1.1] font-extrabold tracking-[-0.04em] sm:text-[56px]"
      >
        I'm a Computer Science graduate from Egypt who loves the moment an idea
        becomes a fast, <em className="font-serif font-medium">polished</em>{" "}
        interface that just works.
      </h2>

      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, index) => (
          <li key={item.title} className="border-t-[1.5px] border-ink pt-4">
            <span className="font-mono text-[13px] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
            <p className="mt-2 text-secondary">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
