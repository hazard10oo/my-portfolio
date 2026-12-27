import { links } from "../data/links";

const outline =
  "flex h-14 items-center rounded-full border-[1.5px] border-ink px-6 font-bold";

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[1440px] scroll-mt-[88px] px-6 py-24 lg:px-16"
    >
      <p className="font-mono text-sm text-muted">(05) Contact</p>

      <div className="mt-6 rounded-[28px] bg-lime p-6 sm:p-12">
        <h2
          id="contact-title"
          className="text-[44px] leading-none font-extrabold tracking-[-0.04em] sm:text-[76px]"
        >
          Let's work together.
        </h2>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg text-secondary">
            Open to Junior Frontend Developer roles.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={links.email}
              className="flex h-14 items-center rounded-full bg-ink px-7 font-bold text-cream"
            >
              Email
            </a>
            <a href={links.cv} download className={outline}>
              Download CV
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className={outline}
            >
              LinkedIn
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className={outline}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
