import { BookOpenCheck, ChartNoAxesCombined, Landmark, Lightbulb } from "lucide-react";
import { Stagger, StaggerItem } from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { BudgetVignette, FilingVignette, ReconcileVignette, ScenarioVignette } from "../../Visuals/ServiceVignettes";
import { SERVICES } from "../../../Content/site";

const VISUALS = {
  accounting: { icon: BookOpenCheck, Vignette: ReconcileVignette },
  tax: { icon: Landmark, Vignette: FilingVignette },
  management: { icon: ChartNoAxesCombined, Vignette: BudgetVignette },
  advisory: { icon: Lightbulb, Vignette: ScenarioVignette },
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

        <Stagger stagger={0.1} className="mt-14 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const { icon: Icon, Vignette } = VISUALS[service.key];
            return (
              <StaggerItem
                as="article"
                key={service.key}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="group flex flex-col rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-3 transition-[border-color,box-shadow] duration-200 hover:border-uc-border-interactive hover:shadow-raised"
              >
                <Vignette />

                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-5 sm:pb-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-ui bg-uc-primary-soft text-uc-on-primary-soft">
                      <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-headline-lg text-uc-text-primary">{service.title}</h3>
                    <span className="ml-auto font-mono text-figure-sm text-uc-text-muted tnum">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 text-body-md text-uc-text-secondary">{service.desc}</p>

                  <ul className="mt-5 border-t border-uc-border-base">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-uc-border-base py-2.5 text-body-sm text-uc-text-primary last:border-b-0"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-uc-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
