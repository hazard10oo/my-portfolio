import { Briefcase, Code, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// TODO: replace these placeholders with my real links
const EMAIL = "mailto:mohamedzeky107@example.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/mohamed-mahmud-dev";
const GITHUB_URL = "https://github.com/hazard10oo";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

const contactLinks: ContactLink[] = [
  { label: "Email", value: "Send me an email", href: EMAIL, icon: Mail },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: LINKEDIN_URL,
    icon: Briefcase,
  },
  { label: "GitHub", value: "See my code", href: GITHUB_URL, icon: Code },
];

function Contact() {
  return (
    <section className="border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="contact"
          label="05. Contact"
          title="Let's work together"
        />

        <Reveal className="mt-10">
          <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
            <p className="text-xl leading-8 md:text-2xl">
              I'm currently open to Junior Frontend Developer opportunities.{" "}
              <span className="text-accent">Let's connect!</span>
            </p>

            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-line bg-background p-4 transition-colors hover:border-accent"
                  >
                    <link.icon size={18} className="text-accent" />
                    <span>
                      <span className="block text-sm font-semibold">
                        {link.label}
                      </span>
                      <span className="block text-xs text-muted">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
