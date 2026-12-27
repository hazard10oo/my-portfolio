import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";

const navLinks = ["Work", "About", "Skills", "Services", "Contact"];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(headerRef.current, {
          yPercent: -100,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "all",
        });
      });
    },
    { scope: headerRef },
  );

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-20 border-b bg-cream ${isScrolled ? "border-ink" : "border-transparent"}`}
    >
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:px-16">
        <a href="#" className="text-[26px] font-extrabold tracking-tight">
          Mohamed.
        </a>

        <nav aria-label="Main" className="hidden gap-9 font-medium md:flex">
          {navLinks.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="py-3 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden h-11 items-center rounded-full bg-ink px-6 font-bold text-cream md:flex"
        >
          Hire me
        </a>

        <button
          type="button"
          className="h-11 px-2 font-bold md:hidden"
          aria-label="Open menu"
          onClick={() => menuRef.current?.showModal()}
        >
          Menu
        </button>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-cream p-6 text-ink"
      >
        <button
          type="button"
          className="ml-auto block h-11 px-2 font-bold"
          onClick={closeMenu}
        >
          Close
        </button>
        <nav
          aria-label="Mobile"
          className="mt-8 flex flex-col gap-4 text-4xl font-extrabold"
        >
          {navLinks.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={closeMenu}
              className="py-2"
            >
              {label}
            </a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}

export default Navbar;
