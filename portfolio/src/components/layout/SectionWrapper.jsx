import { motion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
export default function SectionWrapper({
  id,
  eyebrow,
  title,
  highlight,
  description,
  children,
  className = "",
  alternate = false,
}) {
  const reduced = useReducedMotion();
  return (
    <section
      id={id}
      className={`section neon-section ${alternate ? "alternate" : ""} ${className}`}
      aria-labelledby={id + "-heading"}
    >
      <div className="container relative">
        <motion.div
          id={id + "-heading"}
          initial={reduced ? false : { opacity: 0.8, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0 : 0.55 }}
        >
          <SectionHeading {...{ eyebrow, title, highlight, description }} />
        </motion.div>
        {children}
      </div>
    </section>
  );
}
