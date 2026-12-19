import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

const links: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const ids = links.map((link) => link.href.slice(1));

    function updateActiveLink() {
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;

      if (isAtBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      let current = "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActiveId(current);
    }

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveLink);
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold tracking-tight text-text">
          Mohamed<span className="text-accent">.</span>
        </a>

        <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
          {links.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`transition-colors hover:text-accent ${
                  isActive ? "text-accent" : "text-muted"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-md border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-background md:block"
        >
          Hire me
        </a>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <nav
          aria-label="Mobile"
          className="flex flex-col gap-4 border-t border-line p-4 md:hidden"
        >
          {links.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`transition-colors hover:text-accent ${
                  isActive ? "text-accent" : "text-muted"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="text-accent"
            onClick={() => setIsOpen(false)}
          >
            Hire me
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
