import { Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/data/socialLinks";
const icons = [Github, Linkedin, Mail];
export default function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.map((s, i) => {
        const Icon = icons[i];
        return (
          <a
            className="icon-btn"
            key={s.label}
            href={s.href}
            target={s.href.startsWith("https:") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
}
