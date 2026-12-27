import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "../lib/gsap";

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("h1", { autoAlpha: 0 });

        SplitText.create("h1", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) => {
            gsap.set(split.masks, {
              paddingBottom: "0.12em",
              marginBottom: "-0.12em",
            });
            gsap.set("h1", { autoAlpha: 1 });
            return gsap.from(split.lines, {
              yPercent: 120,
              duration: 1,
              ease: "power4.out",
              stagger: 0.12,
              delay: 0.2,
            });
          },
        });

        gsap
          .timeline({ delay: 0.7 })
          .from("[data-intro]", { y: 24, autoAlpha: 0, stagger: 0.1 })
          .from(
            "[data-badge]",
            { scale: 0.6, autoAlpha: 0, ease: "back.out(1.7)" },
            "<0.2",
          )
          .to("[data-badge]", {
            keyframes: { rotation: [-8, -4, -12, -8], easeEach: "sine.inOut" },
            duration: 12,
            repeat: -1,
            ease: "none",
          });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-[1440px] px-6 pt-28 pb-20 lg:px-16"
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

      <div
        data-badge
        className="on-lime absolute top-32 right-6 flex size-24 -rotate-8 flex-col items-center justify-center rounded-full bg-lime text-center text-sm leading-tight font-bold max-sm:static max-sm:mt-6 lg:right-16 lg:size-[132px] lg:text-base"
      >
        <span
          aria-hidden="true"
          className="mb-1 size-2.5 rounded-full bg-ink"
        />
        Open
        <br />
        to work
      </div>

      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p
          data-intro
          className="max-w-[560px] text-xl leading-relaxed text-secondary"
        >
          Hi, I'm Mohamed Salah. I turn ideas into modern, responsive and
          user-friendly web apps with React, TypeScript and Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            data-intro
            href="#work"
            className="flex h-14 items-center rounded-full bg-ink px-7 font-bold text-cream"
          >
            View my work ↗
          </a>
          <a
            data-intro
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
