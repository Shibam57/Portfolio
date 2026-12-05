import { useState, useRef, lazy } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectModal from "@/components/projects/ProjectModal";
import SceneHost from "@/three/canvas/SceneHost";
import { projects } from "@/data/projects";
const ProjectsCanvas = lazy(() => import("@/three/canvas/ProjectsCanvas"));
export default function Projects() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const focus = useRef(null);
  const items =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);
  return (
    <SectionWrapper
      id="projects"
      eyebrow="03 / SELECTED WORK"
      title="Featured"
      highlight="Projects."
      description="A collection of full-stack applications and frontend development projects."
      alternate
    >
      <div className="project-universe grid items-center gap-5 md:grid-cols-2">
        <div className="p-6 md:p-9">
          <p className="section-eyebrow">PROJECT CONSTELLATION</p>
          <h3 className="mt-3 text-3xl">Ideas. Code. Impact.</h3>
          <p className="mt-3">
            Explore the applications I have built, from full-stack platforms to
            interactive frontend experiences.
          </p>
          <span className="neon-chip mt-5 inline-flex rounded-full px-3 py-1 text-xs">
            {projects.length} projects · 2 categories
          </span>
        </div>
        <SceneHost component={ProjectsCanvas} kind="projects" />
      </div>
      <ProjectFilter
        categories={["All", "Full Stack", "Frontend"]}
        active={category}
        onChange={setCategory}
      />
      <p className="result-count" role="status">
        {items.length} / {projects.length} projects
      </p>
      <ProjectGrid
        items={items}
        onDetails={(p, t) => {
          focus.current = t;
          setSelected(p);
        }}
      />
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          returnFocusRef={focus}
        />
      )}
    </SectionWrapper>
  );
}
