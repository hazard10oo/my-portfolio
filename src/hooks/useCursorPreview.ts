import type { RefObject } from "react";
import { gsap, useGSAP } from "../lib/gsap";

// Rows need data-image, the floating card needs data-preview
export function useCursorPreview(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const root = scope.current!;
          const card = root.querySelector<HTMLElement>("[data-preview]")!;
          const image = card.querySelector("img")!;
          const rows = root.querySelectorAll<HTMLElement>("[data-image]");

          gsap.set(card, {
            autoAlpha: 0,
            scale: 0.8,
            rotation: 4,
            xPercent: -50,
            yPercent: -50,
          });
          const moveX = gsap.quickTo(card, "x", {
            duration: 0.5,
            ease: "power3",
          });
          const moveY = gsap.quickTo(card, "y", {
            duration: 0.5,
            ease: "power3",
          });

          const move = (e: MouseEvent) => {
            moveX(e.clientX);
            moveY(e.clientY - 120);
          };
          const show = (e: MouseEvent) => {
            image.src = (e.currentTarget as HTMLElement).dataset.image!;
            // start at the cursor instead of flying in from the corner
            gsap.set(card, { x: e.clientX, y: e.clientY - 120 });
            move(e);
            gsap.to(card, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.3,
              overwrite: "auto",
            });
          };
          const hide = () =>
            gsap.to(card, {
              autoAlpha: 0,
              scale: 0.8,
              duration: 0.3,
              overwrite: "auto",
            });

          rows.forEach((row) => {
            row.addEventListener("mouseenter", show);
            row.addEventListener("mousemove", move);
            row.addEventListener("mouseleave", hide);
          });

          return () => {
            rows.forEach((row) => {
              row.removeEventListener("mouseenter", show);
              row.removeEventListener("mousemove", move);
              row.removeEventListener("mouseleave", hide);
            });
          };
        },
      );
    },
    { scope },
  );
}
