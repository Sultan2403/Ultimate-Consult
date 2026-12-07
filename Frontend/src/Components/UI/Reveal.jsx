import { motion, useReducedMotion } from "motion/react";

/** Fades and lifts its children once, when they scroll into view. Does nothing under reduced motion. */
export default function Reveal({ as = "div", delay = 0, className, children, ...props }) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Component>
  );
}
