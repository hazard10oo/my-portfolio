import { links } from "../data/links";

const footerLinks = [
  { label: "Email", href: links.email },
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
];

function Footer() {
  return (
    <footer className="overflow-hidden border-t-[1.5px] border-ink">
      <div className="mx-auto max-w-[1440px] px-6 pt-6 lg:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex gap-8 font-bold">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") && {
                    target: "_blank",
                    rel: "noreferrer",
                  })}
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            © 2026 Mohamed Salah. Built with React, TypeScript and Tailwind CSS.
          </p>
        </div>

        {/* cropped on purpose at the bottom edge */}
        <p
          aria-hidden="true"
          className="mt-20 -mb-[0.1em] text-[25vw] leading-[0.8] font-extrabold tracking-[-0.06em] whitespace-nowrap sm:text-[18.75vw] min-[1440px]:text-[270px]"
        >
          Mohamed
          <span className="text-lime [-webkit-text-stroke:3px_var(--color-ink)]">
            .
          </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
