import { ArrowUpRight, Download } from "lucide-react";
import Button from "@/components/ui/Button";
import { personal } from "@/data/personal";
export default function HeroActions() {
  return (
    <div className="hero-actions">
      <Button href="#projects">
        Explore my work <ArrowUpRight size={19} />
      </Button>
      <Button
        href={personal.resume}
        download="Shibam_Samanta_Resume.pdf"
        variant="outline"
      >
        <Download size={18} /> Resume
      </Button>
    </div>
  );
}
