import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { CertificateMedia } from "./CertificateCard";
export default function CertificateModal({
  certificate: c,
  onClose,
  returnFocusRef,
}) {
  const [pdf, setPdf] = useState(false);
  const url = c.documentUrl || c.image;
  return (
    <Modal title={c.title} {...{ onClose, returnFocusRef }}>
      <div className="modal-media certificate-modal-media">
        <CertificateMedia certificate={c} />
      </div>
      <h3>{c.issuer}</h3>
      <p>{c.description}</p>
      <dl className="detail-grid">
        {[
          ["Issue date", c.issueDate],
          ["Duration", c.duration],
          ["Grade", c.grade],
          ["Project", c.project],
        ]
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
      {c.documentUrl && (
        <>
          <Button
            variant="outline"
            aria-expanded={pdf}
            onClick={() => setPdf((v) => !v)}
          >
            {pdf ? "Hide PDF" : "Preview PDF"}
          </Button>
          {pdf && (
            <iframe
              className="pdf-viewer"
              src={c.documentUrl}
              title={c.title + " PDF"}
            />
          )}
          <p>
            Use the open document action if your browser does not support
            embedded PDFs.
          </p>
        </>
      )}
      {url ? (
        <div className="action-row">
          <Button
            href={url}
            download={c.id + (c.documentUrl ? ".pdf" : ".webp")}
          >
            <Download size={17} />{" "}
            {c.publicCopy ? "Download public copy" : "Download certificate"}
          </Button>
          <Button href={url} target="_blank" variant="outline">
            {c.publicCopy ? "Open public copy" : "Open original"}{" "}
            <ExternalLink size={17} />
          </Button>
        </div>
      ) : (
        <p>Certificate file has not been supplied.</p>
      )}
    </Modal>
  );
}
