function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-[1440px] px-6 pt-10 pb-20 lg:px-16"
    >
      <p className="font-mono text-sm text-muted">
        (Junior frontend developer — Egypt)
      </p>

      <h1
        id="hero-title"
        className="mt-6 text-[56px] leading-[0.95] font-extrabold tracking-[-0.05em] sm:text-[96px] lg:text-[140px] lg:leading-[0.92]"
      >
        <span className="block">Clean code,</span>
        <span className="block">
          bold <em className="font-serif font-medium">interfaces.</em>
        </span>
      </h1>

      <div className="absolute top-16 right-6 flex size-24 -rotate-8 flex-col items-center justify-center rounded-full bg-lime text-center text-sm leading-tight font-bold max-sm:static max-sm:mt-6 lg:right-16 lg:size-[132px] lg:text-base">
        <span
          aria-hidden="true"
          className="mb-1 size-2.5 rounded-full bg-ink"
        />
        Open
        <br />
        to work
      </div>

      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[560px] text-xl leading-relaxed text-secondary">
          Hi, I'm Mohamed Salah. I turn ideas into modern, responsive and
          user-friendly web apps with React, TypeScript and Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="flex h-14 items-center rounded-full bg-ink px-7 font-bold text-cream"
          >
            View my work ↗
          </a>
          <a
            href="#contact"
            className="flex h-14 items-center rounded-full border-[1.5px] border-ink px-7 font-bold"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
