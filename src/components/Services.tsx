import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { services } from "../data/services";

function Services() {
  return (
    <section className="border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="services"
          label="04. Services"
          title="What I can do"
        />

        <Reveal className="mt-10">
          <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li
                key={service.title}
                className="bg-background p-6 transition-colors hover:bg-surface"
              >
                <service.icon size={20} className="text-accent" />
                <h3 className="mt-4 text-sm font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export default Services;
