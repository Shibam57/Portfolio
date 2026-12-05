import TiltCard from "@/components/ui/TiltCard";
import { getSkillIcon } from "./skillIcons";
export default function SkillCard({ item }) {
  const [Icon, color] = getSkillIcon(item.id);
  return (
    <TiltCard cardClassName="skill-card" maxTilt={8}>
      <div
        className="relative flex min-h-32 flex-col items-center justify-center gap-2 text-center"
        style={{ "--skill-accent": color }}
      >
        <span
          className="skill-logo-wrap grid h-16 w-16 place-items-center rounded-2xl"
          aria-hidden="true"
        >
          <Icon className="skill-logo" size={36} />
        </span>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-xs">{item.category}</p>
      </div>
    </TiltCard>
  );
}
