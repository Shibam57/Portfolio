import { useState, lazy } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import SkillFilter from "@/components/skills/SkillFilter";
import SkillGrid from "@/components/skills/SkillGrid";
import SceneHost from "@/three/canvas/SceneHost";
import { skills } from "@/data/skills";
const SkillsCanvas = lazy(() => import("@/three/canvas/SkillsCanvas"));
const categories = ["All", ...new Set(skills.map((s) => s.category))];
export default function Skills() {
  const [category, setCategory] = useState("All");
  const items =
    category === "All" ? skills : skills.filter((s) => s.category === category);
  return (
    <SectionWrapper
      id="skills"
      eyebrow="02 / TECHNICAL EXPERTISE"
      title="My"
      highlight="Skills."
      description="The technologies I use to build, connect and improve digital products."
    >
      <div className="skills-orbit relative overflow-hidden">
        <div>
          <p className="section-eyebrow">TECHNOLOGY CONSTELLATION</p>
          <h3>Tools for every layer of the stack.</h3>
          <p>
            Explore my technical skills by category. The interactive orbit
            illustrates a selection of the technologies below.
          </p>
        </div>
        <SceneHost component={SkillsCanvas} kind="skills" items={items} />
      </div>
      <SkillFilter
        categories={categories}
        active={category}
        onChange={setCategory}
      />
      <p className="result-count" role="status">
        {items.length} skills
      </p>
      <SkillGrid items={items} />
    </SectionWrapper>
  );
}
