import { useState, useRef } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import CertificateFilter from "@/components/certifications/CertificateFilter";
import CertificateGrid from "@/components/certifications/CertificateGrid";
import CertificateModal from "@/components/certifications/CertificateModal";
import { certifications } from "@/data/certifications";
const categories = ["All", ...new Set(certifications.map((c) => c.category))];
export default function Certifications() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const focus = useRef(null);
  const items =
    category === "All"
      ? certifications
      : certifications.filter((c) => c.category === category);
  return (
    <SectionWrapper
      id="certifications"
      eyebrow="05 / PROFESSIONAL ACHIEVEMENTS"
      title="My"
      highlight="Certifications."
      description="Continuous learning through structured training and certification programs."
    >
      
      <CertificateFilter
        categories={categories}
        active={category}
        onChange={setCategory}
      />
      <p className="result-count" role="status">
        {items.length} / {certifications.length} certifications
      </p>
      <CertificateGrid
        items={items}
        onDetails={(c, t) => {
          focus.current = t;
          setSelected(c);
        }}
      />
      {selected && (
        <CertificateModal
          certificate={selected}
          onClose={() => setSelected(null)}
          returnFocusRef={focus}
        />
      )}
    </SectionWrapper>
  );
}
