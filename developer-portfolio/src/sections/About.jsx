import SectionWrapper from "@/components/layout/SectionWrapper";
import ProfileCard from "@/components/about/ProfileCard";
import ServiceCard from "@/components/about/ServiceCard";
import { personal } from "@/data/personal";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { skills } from "@/data/skills";
export default function About() {
  return (
    <SectionWrapper
      id="about"
      eyebrow="01 / INTRODUCTION"
      title="About"
      highlight="Me."
      description="A developer driven by curiosity, practical problem-solving and continuous learning."
      alternate
    >
      <div className="about-grid">
        <ProfileCard />
        <div className="about-copy min-w-0">
          <p className="section-eyebrow">THE PERSON BEHIND THE CODE</p>
          <h3>Turning ideas into meaningful digital experiences.</h3>
          <p>{personal.bio}</p>
          <div className="stats-grid">
            {[
              [projects.length, "Projects"],
              [skills.length, "Skills"],
              [certifications.length, "Certificates"],
            ].map(([v, l]) => (
              <div className="glass-card stat" key={l}>
                <strong>{v}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="three-grid service-grid">
        {services.map((item) => (
          <ServiceCard key={item.title} item={item} />
        ))}
      </div>
    </SectionWrapper>
  );
}
