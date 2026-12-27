import { useEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

export function useSmoothScroll() {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (
        !link ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      event.preventDefault();
      const hash = link.getAttribute("href")!;
      const target =
        hash === "#" ? null : document.querySelector<HTMLElement>(hash);
      history.pushState(null, "", hash);

      gsap.to(window, {
        duration: 1,
        ease: "power3.inOut",
        scrollTo: { y: target ?? 0, offsetY: target ? 88 : 0, autoKill: true },
        onComplete: () => {
          if (!target) return;
          target.tabIndex = -1;
          target.style.outline = "none";
          target.focus({ preventScroll: true });
        },
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
