import { motion } from "motion/react";
import { Atom, Database, Code2 } from "lucide-react";
import HeroActions from "./HeroActions";
import SocialLinks from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
export default function HeroContent() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="hero-content"
      initial={reduced ? false : { opacity: 0.8, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.65 }}
    >
      <p className="section-eyebrow">
        <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES
      </p>
      <p className="hero-kicker">HELLO, I'M {personal.name.toUpperCase()}</p>
      
      <h2>
        Full Stack Developer <span className="hero-divider">/</span> MERN
      </h2>
      <p>
        I create modern, responsive applications and thoughtful digital
        experiences — from polished interfaces to reliable APIs.
      </p>
      <div className="hero-tech flex flex-wrap gap-2 mt-5">
        {[
          [Atom, "React"],
          [Code2, "Node.js"],
          [Database, "MongoDB"],
        ].map(([Icon, label]) => (
          <span
            key={label}
            className="neon-chip inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs"
          >
            <Icon size={16} />
            {label}
          </span>
        ))}
      </div>
      <HeroActions />
      <SocialLinks />
    </motion.div>
  );
}
