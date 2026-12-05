import { CalendarDays, MapPin, Clock3, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
export default function ExperienceCard({ item }) {
  return (
    <GlassCard className="experience-card">
      <div className="card-topline">
        <span className="tag">
          {item.type === "employment"
            ? "Professional employment"
            : "Technical training"}
        </span>
        {item.current && (
          <span className="status-badge">
            <span className="status-dot" /> Current role
          </span>
        )}
      </div>
      <p className="metadata">
        <CalendarDays size={16} />{" "}
        {[item.startDate, item.endDate].filter(Boolean).join(" – ")}
      </p>
      <h4>{item.role}</h4>
      <p className="issuer">{item.organization}</p>
      <div className="metadata">
        {item.location && (
          <span>
            <MapPin size={15} /> {item.location}
          </span>
        )}
        {item.duration && (
          <span>
            <Clock3 size={15} /> {item.duration}
          </span>
        )}
      </div>
      <p>{item.description}</p>
      {item.responsibilities && (
        <ul className="responsibilities">
          {item.responsibilities.map((r) => (
            <li key={r}>
              <CheckCircle2 size={17} />
              {r}
            </li>
          ))}
        </ul>
      )}
      <div className="tags">
        {item.skills?.map((s) => (
          <span className="tag" key={s}>
            {s}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}
