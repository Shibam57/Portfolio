import { motion, AnimatePresence } from "motion/react";
import CertificateCard from "./CertificateCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
export default function CertificateGrid({ items, onDetails }) {
  const reduced = useReducedMotion();
  return (
    <div className="three-grid">
      <AnimatePresence initial={false}>
        {items.map((c) => (
          <motion.div
            key={c.id}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            <CertificateCard certificate={c} onDetails={onDetails} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
