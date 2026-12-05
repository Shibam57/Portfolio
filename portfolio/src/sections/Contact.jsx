import { lazy } from "react";
import { Globe2, MapPin } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import SceneHost from "@/three/canvas/SceneHost";
import { siteConfig } from "@/config/site.config";
const ContactCanvas = lazy(() => import("@/three/canvas/ContactCanvas"));
export default function Contact() {
  return (
    <SectionWrapper
      id="contact"
      eyebrow="06 / ESTABLISH CONNECTION"
      title="Let's"
      highlight="Connect."
      description="Have a project, job opportunity or collaboration in mind?"
      alternate
    >
      <div className="contact-layout">
        {siteConfig.features.enableContactForm && <ContactForm />}
        <div className="glass-card globe-card relative overflow-hidden">
          <h3>
            <Globe2 size={23} /> Global connections
          </h3>
          <SceneHost component={ContactCanvas} kind="earth" />
          <p className="globe-location">
            <MapPin size={16} /> Kolkata · India
          </p>
          <div className="status-badge">
            <span className="status-dot" /> Open to work
          </div>
        </div>
      </div>
      <ContactInfo />
    </SectionWrapper>
  );
}
