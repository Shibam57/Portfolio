import { motion, AnimatePresence } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ProjectCard from "./ProjectCard";
export default function ProjectGrid({ items, onDetails }) {
  const reduced = useReducedMotion();
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 items-stretch">
      <AnimatePresence initial={false}>
        {items.map((project) => (
          <motion.div
            className="min-w-0"
            key={project.id}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          >
            <ProjectCard project={project} onDetails={onDetails} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
