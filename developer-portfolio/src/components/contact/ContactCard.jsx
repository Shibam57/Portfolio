import { useState } from "react";
import { Copy, Check } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
export default function ContactCard({
  icon: Icon,
  title,
  value,
  href,
  copyable,
}) {
  const [status, setStatus] = useState("");
  return (
    <TiltCard cardClassName="contact-card">
      <Icon className="accent-icon" />
      <div className="contact-card-content">
        <h4>{title}</h4>
        {href ? <a href={href}>{value}</a> : <p>{value}</p>}
        <small role="status">{status}</small>
      </div>
      {copyable && (
        <button
          className="icon-btn"
          aria-label={"Copy " + title}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setStatus("Copied");
            } catch {
              setStatus("Select and copy manually.");
            }
          }}
        >
          {status === "Copied" ? <Check size={17} /> : <Copy size={17} />}
        </button>
      )}
    </TiltCard>
  );
}
