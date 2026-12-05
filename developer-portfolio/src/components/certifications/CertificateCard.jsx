import { useState } from "react";
import { Award, FileText, ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import Button from "@/components/ui/Button";
export function CertificateMedia({ certificate }) {
  const [failed, setFailed] = useState(false);
  return certificate.image && !failed ? (
    <img
      className="certificate-image"
      src={certificate.image}
      alt={certificate.title + " certificate"}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="certificate-placeholder">
      {certificate.documentUrl ? <FileText size={40} /> : <Award size={40} />}
      <span>{certificate.issuer}</span>
      <small>
        {certificate.documentUrl ? "PDF DOCUMENT" : "PREVIEW UNAVAILABLE"}
      </small>
    </div>
  );
}
export default function CertificateCard({ certificate, onDetails }) {
  return (
    <TiltCard cardClassName="certificate-card">
      <div className="certificate-media">
        <CertificateMedia certificate={certificate} />
        <span className="media-label">
          {certificate.documentUrl
            ? "PDF"
            : certificate.image
              ? "IMAGE"
              : "DETAILS"}
        </span>
      </div>
      <div className="card-body relative">
        <p className="section-eyebrow">{certificate.category}</p>
        <h3>{certificate.title}</h3>
        <p className="issuer">{certificate.issuer}</p>
        <p className="metadata">
          {[certificate.issueDate, certificate.duration]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p>{certificate.description}</p>
        <div className="tags">
          {certificate.skills?.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>
        <Button
          variant="outline"
          fullWidth
          aria-haspopup="dialog"
          onClick={(e) => onDetails(certificate, e.currentTarget)}
        >
          {certificate.image || certificate.documentUrl
            ? "View certificate"
            : "View details"}{" "}
          <ArrowUpRight size={16} />
        </Button>
      </div>
    </TiltCard>
  );
}
