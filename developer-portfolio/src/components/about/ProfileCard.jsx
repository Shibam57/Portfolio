import { MapPin } from "lucide-react";
import { personal } from "@/data/personal";
import TiltCard from "@/components/ui/TiltCard";
export default function ProfileCard() {
  return (
    <TiltCard className="portrait-tilt" cardClassName="profile-card">
      <div className="portrait-frame">
        {personal.image ? (
          <img
            src={personal.image}
            alt="Shibam Samanta"
            loading="lazy"
            decoding="async"
            width={720}
            height={846}
          />
        ) : (
          <span>SS</span>
        )}
      </div>
      <div className="profile-caption">
        <h3>{personal.name}</h3>
        <p>{personal.title}</p>
        <span>
          <MapPin size={15} /> {personal.location.display}
        </span>
      </div>
    </TiltCard>
  );
}
