import { useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import Button from "@/components/ui/Button";
export function ProjectMedia({ project }) {
  const [failed, setFailed] = useState(false);
  return project.image && !failed ? (
    <img
      className="project-image"
      src={project.image}
      alt={project.title + " — " + project.imageType}
      onError={() => setFailed(true)}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <div className="project-placeholder">
      <Code2 size={44} />
      <span>{project.title}</span>
      <small>SCREENSHOT NOT YET ADDED</small>
    </div>
  );
}
export default function ProjectCard({ project, onDetails }) {
  return (
    <TiltCard cardClassName="project-card" maxTilt={8}>
      <div className="project-media">
        <ProjectMedia project={project} />
        <span className="media-label">{project.category}</span>
        <span className="project-art-label">{project.imageType}</span>
      </div>
      <div className="card-body relative">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.technologies.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <Button
          fullWidth
          variant="outline"
          aria-haspopup="dialog"
          onClick={(e) => onDetails(project, e.currentTarget)}
        >
          View project <ArrowUpRight size={17} />
        </Button>
      </div>
    </TiltCard>
  );
}
