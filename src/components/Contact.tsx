import { useRef } from "react";
import { useMagnetic } from "../hooks/useMagnetic";
import { useReveal } from "../hooks/useReveal";
import { gsap, useGSAP } from "../lib/gsap";
import { links } from "../data/links";

const outline =
  "flex h-14 items-center rounded-full border-[1.5px] border-ink px-6 font-bold";

function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useMagnetic(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-card]", {
          scale: 0.96,
          autoAlpha: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: "[data-card]",
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[1440px] scroll-mt-[88px] px-6 py-24 lg:px-16"
    >
      <p data-reveal className="font-mono text-sm text-muted">
        (05) Contact
      </p>

      <div
        data-card
        className="on-lime mt-6 rounded-[28px] bg-lime p-6 sm:p-12"
      >
        <h2
          data-reveal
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
              data-magnetic
              href={links.email}
              className="flex h-14 items-center rounded-full bg-ink px-7 font-bold text-cream"
            >
              Email
            </a>
            <a data-magnetic href={links.cv} download className={outline}>
              Download CV
            </a>
            <a
              data-magnetic
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className={outline}
            >
              LinkedIn
            </a>
            <a
              data-magnetic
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
