import SectionWrapper from "@/components/layout/SectionWrapper";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import { professionalExperience, trainingExperience } from "@/data/experience";
export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="04 / PROFESSIONAL JOURNEY"
      title="Work"
      highlight="Experience."
      description="Professional growth, technical training and practical problem-solving."
    >
      <div className="stats-grid two-stats">
        <div className="glass-card stat">
          <strong>{professionalExperience.length}</strong>
          <span>Professional role</span>
        </div>
        <div className="glass-card stat">
          <strong>{trainingExperience.length}</strong>
          <span>Training programs</span>
        </div>
      </div>
      <ExperienceTimeline
        items={professionalExperience}
        title="Professional Experience"
      />
      <ExperienceTimeline
        items={trainingExperience}
        title="Technical Training"
        type="training"
      />
    </SectionWrapper>
  );
}
