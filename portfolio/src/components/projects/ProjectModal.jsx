import { ExternalLink, Github } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { ProjectMedia } from "./ProjectCard";
export default function ProjectModal({ project, onClose, returnFocusRef }) {
  return (
    <Modal title={project.title} {...{ onClose, returnFocusRef }}>
      <div className="modal-media">
        <ProjectMedia project={project} />
      </div>
      <p className="section-eyebrow">
        {project.category} · {project.imageType}
      </p>
      <p>{project.description}</p>
      <h3>Technologies</h3>
      <div className="tags">
        {project.technologies.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <div className="action-row">
        {project.liveUrl && (
          <Button href={project.liveUrl} target="_blank">
            Live demo <ExternalLink size={17} />
          </Button>
        )}
        {project.repoUrl && (
          <Button href={project.repoUrl} target="_blank" variant="outline">
            <Github size={17} /> Source code
          </Button>
        )}
        <Button
          href="https://github.com/Shibam57?tab=repositories"
          target="_blank"
          variant="outline"
        >
          GitHub profile
        </Button>
      </div>
    </Modal>
  );
}
