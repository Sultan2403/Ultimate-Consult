import { CalendarCheck, ClipboardList, FileChartColumn } from "lucide-react";
import Reveal from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { STEPS } from "../../../Content/site";
import photo960 from "../../../assets/Images/consultation-960.jpg";
import photo1600 from "../../../assets/Images/consultation-1600.jpg";

// One icon per step, in STEPS order.
const ICONS = [CalendarCheck, ClipboardList, FileChartColumn];

export default function Process_Sec() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-y border-uc-border-base bg-uc-canvas px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-content">
        <SectionHeading id="process-title" eyebrow="How it works" title="From first conversation to finances in order." />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <img
              src={photo960}
              srcSet={`${photo960} 960w, ${photo1600} 1600w`}
              sizes="(min-width: 1024px) 560px, 100vw"
              alt="A consultation in progress: financial reports with charts on the table between an adviser and a client."
              loading="lazy"
              decoding="async"
              width="1600"
              height="1067"
              className="aspect-[4/3] w-full rounded-card border border-uc-border-base object-cover object-[70%_50%]"
            />
            {/* Tint ties the photo into the palette in both themes. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-card bg-gradient-to-tr from-uc-primary/25 via-transparent to-transparent"
            />
          </Reveal>

          <div className="relative">
            {/* Vertical connector behind the step markers. */}
            <span
              aria-hidden="true"
              className="absolute bottom-7 left-7 top-7 w-px bg-gradient-to-b from-uc-primary via-uc-primary/50 to-uc-accent"
            />
            <ol className="relative space-y-9">
              {STEPS.map((step, index) => {
                const Icon = ICONS[index];
                const last = index === STEPS.length - 1;
                return (
                  <Reveal as="li" key={step.title} delay={index * 0.08} className="flex gap-5">
                    <span
                      className={
                        "grid h-14 w-14 shrink-0 place-items-center rounded-card border-4 border-uc-canvas " +
                        (last ? "bg-uc-accent text-uc-on-accent" : "bg-uc-primary text-uc-on-primary")
                      }
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="pt-1">
                      <p className="font-mono text-figure-sm text-uc-accent-text tnum">
                        Step {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-headline-md text-uc-text-primary">{step.title}</h3>
                      <p className="mt-2 text-body-md text-uc-text-secondary">{step.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
