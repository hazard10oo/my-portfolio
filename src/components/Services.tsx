import { useRef } from "react";
import { useReveal } from "../hooks/useReveal";
import { gsap, useGSAP } from "../lib/gsap";
import { services } from "../data/services";

function Services() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("li", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: "ul", start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[1440px] scroll-mt-[88px] px-6 py-24 lg:px-16"
    >
      <p data-reveal className="font-mono text-sm text-muted">
        (04) Services
      </p>
      <h2
        data-reveal
        id="services-title"
        className="mt-4 text-[40px] font-extrabold tracking-[-0.04em] sm:text-[64px]"
      >
        What I can do
      </h2>

      <ul className="mt-12 grid gap-8 lg:grid-cols-2">
        {services.map((service, index) => (
          <li
            key={service.title}
            tabIndex={0}
            className="group flex min-h-[170px] gap-4 border-t-[1.5px] border-ink p-6 transition-colors duration-300 hover:rounded-[20px] hover:border-transparent hover:bg-lime focus-visible:rounded-[20px] focus-visible:border-transparent focus-visible:bg-lime sm:gap-8"
          >
            <span className="pt-2 font-mono text-[13px]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <h3 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[36px]">
                {service.title}
              </h3>
              <p className="mt-3 max-w-[440px] text-secondary">
                {service.description}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="self-start text-2xl transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none"
            >
              ↗
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Services;
