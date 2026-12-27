import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";

const navLinks = ["Work", "About", "Skills", "Services", "Contact"];
const noMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useGSAP(
    () => {
      // which section is in the middle of the screen
      navLinks.forEach((label) => {
        const id = label.toLowerCase();
        ScrollTrigger.create({
          trigger: document.getElementById(id),
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) =>
            setActive((current) =>
              self.isActive ? id : current === id ? "" : current,
            ),
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const header = headerRef.current!;
        gsap.from(header, {
          yPercent: -200,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
        });

        const slide = (yPercent: number) =>
          gsap.to(header, {
            yPercent,
            autoAlpha: 1,
            duration: 0.4,
            overwrite: "auto",
          });
        let hidden = false;

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 80;
            if (hide !== hidden) {
              hidden = hide;
              slide(hide ? -150 : 0);
            }
          },
        });

        // keyboard users must always see the focused link
        const show = () => {
          hidden = false;
          slide(0);
        };
        header.addEventListener("focusin", show);
        return () => header.removeEventListener("focusin", show);
      });
    },
    { scope: headerRef },
  );

  // slide the outline to the active link
  useEffect(() => {
    const indicator = indicatorRef.current!;
    const link = headerRef.current!.querySelector<HTMLElement>(
      `[data-link="${active}"]`,
    );
    const duration = noMotion() ? 0 : 0.4;

    if (!link) {
      gsap.to(indicator, { autoAlpha: 0, duration });
      return;
    }
    gsap.to(indicator, {
      x: link.offsetLeft,
      width: link.offsetWidth,
      autoAlpha: 1,
      duration,
      ease: "power3.out",
    });
  }, [active]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-4 z-40 mx-auto flex h-14 w-[calc(100%-24px)] items-center justify-between rounded-full border-[1.5px] border-ink bg-cream/85 pr-2 pl-5 backdrop-blur-md transition-[width,box-shadow] duration-300 ${
          isScrolled
            ? "shadow-xl min-[769px]:w-[640px]"
            : "min-[769px]:w-[760px]"
        }`}
      >
        <a href="#" className="text-xl font-extrabold tracking-tight">
          Mohamed.
        </a>

        <nav
          aria-label="Main"
          className="relative hidden text-sm font-medium min-[769px]:flex"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="invisible absolute inset-y-0 left-0 rounded-full border-[1.5px] border-ink"
          />
          {navLinks.map((label) => (
            <a
              key={label}
              data-link={label.toLowerCase()}
              href={`#${label.toLowerCase()}`}
              aria-current={
                active === label.toLowerCase() ? "location" : undefined
              }
              className="rounded-full px-2.5 py-2"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-full bg-lime px-4 text-sm font-bold text-night min-[769px]:flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="size-11 text-2xl min-[769px]:hidden"
            aria-label="Open menu"
            onClick={() => menuRef.current?.showModal()}
          >
            ☰
          </button>
        </div>
      </header>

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
    </>
  );
}

export default Navbar;
