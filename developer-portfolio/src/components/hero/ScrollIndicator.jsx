import { ArrowDown } from "lucide-react";
export default function ScrollIndicator() {
  return (
    <a href="#about" className="scroll-indicator">
      <ArrowDown size={18} /> SCROLL TO EXPLORE
    </a>
  );
}
