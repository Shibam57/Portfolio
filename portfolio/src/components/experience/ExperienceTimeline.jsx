import { motion } from "motion/react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  getScrollReveal,
  getTimelineAnimation,
} from "@/animations/scrollAnimations";
import ExperienceCard from "./ExperienceCard";
export default function ExperienceTimeline({
  items,
  title,
  type = "employment",
}) {
  const reduced = useReducedMotion();
  const Icon = type === "employment" ? BriefcaseBusiness : GraduationCap;
  return (
    <div className={"timeline-group " + type}>
      <h3>
        <Icon /> {title}
      </h3>
      <ol className="timeline">
        {items.map((item, i) => (
          <li key={item.id}>
            <span className="timeline-marker">
              <Icon size={21} />
            </span>
            {i < items.length - 1 && (
              <motion.span
                className="timeline-line"
                aria-hidden="true"
                {...getTimelineAnimation(!reduced)}
              />
            )}
            <motion.div {...getScrollReveal(!reduced)}>
              <ExperienceCard item={item} />
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
