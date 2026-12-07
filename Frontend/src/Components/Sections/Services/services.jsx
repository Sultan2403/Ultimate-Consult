import { BookOpenCheck, ChartNoAxesCombined, Landmark, Lightbulb } from "lucide-react";
import Reveal from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { SERVICES } from "../../../Content/site";

const ICONS = {
  accounting: BookOpenCheck,
  tax: Landmark,
  management: ChartNoAxesCombined,
  advisory: Lightbulb,
};

export default function Services_Sec() {
  return (
    <section id="services" aria-labelledby="services-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-content">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Everything your finance function needs, under one roof."
          intro="Take a single service or the whole set. Either way, you deal with one accountable adviser who knows your business."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.key];
            return (
              <Reveal
                as="article"
                key={service.key}
                delay={(index % 2) * 0.06}
                className="group flex flex-col rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6 transition-colors duration-200 hover:border-uc-border-interactive sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-ui bg-uc-primary-soft text-uc-on-primary-soft">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-figure-sm text-uc-text-muted tnum">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-headline-lg text-uc-text-primary">{service.title}</h3>
                <p className="mt-2 text-body-md text-uc-text-secondary">{service.desc}</p>

                <ul className="mt-6 border-t border-uc-border-base">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 border-b border-uc-border-base py-2.5 text-body-sm text-uc-text-primary last:border-b-0">
                      <span className="h-px w-3 shrink-0 bg-uc-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
