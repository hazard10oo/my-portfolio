const items = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "REST APIs",
  "Git",
  "Responsive design",
];

import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

function Marquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current!;
        const loop = gsap.to("[data-track]", {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
        const pause = () => loop.pause();
        const play = () => loop.play();

        root.addEventListener("mouseenter", pause);
        root.addEventListener("mouseleave", play);

        return () => {
          root.removeEventListener("mouseenter", pause);
          root.removeEventListener("mouseleave", play);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="on-ink flex h-[76px] items-center overflow-hidden bg-ink text-[28px] font-bold text-lime"
    >
      <div data-track className="flex w-max">
        {/* two copies for the seamless loop */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                {item}
                <span aria-hidden="true" className="mx-10 text-xl">
                  ✺
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
