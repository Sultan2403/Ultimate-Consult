import Reveal from "../../UI/Reveal";
import SectionHeading from "../../UI/SectionHeading";
import { STEPS } from "../../../Content/site";

export default function Process_Sec() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-y border-uc-border-base bg-uc-canvas px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-content">
        <SectionHeading id="process-title" eyebrow="How it works" title="From first conversation to finances in order." />

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.08} className="relative border-t-2 border-uc-primary pt-6">
              <p className="font-mono text-figure-sm text-uc-accent-text tnum">Step {String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-headline-md text-uc-text-primary">{step.title}</h3>
              <p className="mt-2 text-body-md text-uc-text-secondary">{step.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
