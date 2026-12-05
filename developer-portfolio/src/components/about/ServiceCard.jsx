import { Code2, Server, Layers } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
const icons = { code: Code2, server: Server, layers: Layers };
export default function ServiceCard({ item }) {
  const Icon = icons[item.icon];
  return (
    <TiltCard>
      <Icon className="accent-icon" />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </TiltCard>
  );
}
