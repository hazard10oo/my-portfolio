import type { RefObject } from "react";
import { gsap, useGSAP } from "../lib/gsap";

// Pulls every [data-magnetic] element up to 12px toward the cursor
export function useMagnetic(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cleanups = gsap.utils
            .toArray<HTMLElement>("[data-magnetic]")
            .map((button) => {
              const move = (e: MouseEvent) => {
                const box = button.getBoundingClientRect();
                const clamp = gsap.utils.clamp(-12, 12);
                gsap.to(button, {
                  x: clamp((e.clientX - box.left - box.width / 2) * 0.3),
                  y: clamp((e.clientY - box.top - box.height / 2) * 0.5),
                  duration: 0.3,
                  overwrite: "auto",
                });
              };
              const reset = () =>
                gsap.to(button, {
                  x: 0,
                  y: 0,
                  duration: 0.8,
                  ease: "elastic.out(1, 0.4)",
                  overwrite: "auto",
                });

              button.addEventListener("mousemove", move);
              button.addEventListener("mouseleave", reset);
              return () => {
                button.removeEventListener("mousemove", move);
                button.removeEventListener("mouseleave", reset);
              };
            });

          return () => cleanups.forEach((cleanup) => cleanup());
        },
      );
    },
    { scope },
  );
}
