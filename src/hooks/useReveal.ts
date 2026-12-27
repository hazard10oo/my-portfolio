import type { RefObject } from "react";
import { gsap, useGSAP, SplitText } from "../lib/gsap";

// Reveals every [data-reveal] element line by line when it scrolls into view
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (split) => {
              gsap.set(split.masks, {
                paddingBottom: "0.12em",
                marginBottom: "-0.12em",
              });
              return gsap.from(split.lines, {
                yPercent: 120,
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              });
            },
          });
        });
      });
    },
    { scope },
  );
}
