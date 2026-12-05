import { Mail, Phone, MapPin } from "lucide-react";
import { personal } from "@/data/personal";
import SocialLinks from "@/components/ui/SocialLinks";
import ContactCard from "./ContactCard";
export default function ContactInfo() {
  return (
    <div className="contact-info">
      <h3>Connection channels</h3>
      <div className="three-grid">
        <ContactCard
          icon={Mail}
          title="Email"
          value={personal.contact.email}
          href={"mailto:" + personal.contact.email}
          copyable
        />
        <ContactCard
          icon={Phone}
          title="Phone"
          value={personal.contact.phone}
          href={personal.contact.phoneHref}
          copyable
        />
        <ContactCard
          icon={MapPin}
          title="Location"
          value={personal.location.display}
        />
      </div>
      <SocialLinks />
    </div>
  );
}
