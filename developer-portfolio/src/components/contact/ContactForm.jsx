import { Send, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import { useContactForm } from "@/hooks/useContactForm";
import { CONTACT_LIMITS } from "@/utils/validation";
import { personal } from "@/data/personal";
export default function ContactForm() {
  const {
    values,
    errors,
    status,
    isConfigured,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  } = useContactForm();
  const mailto =
    "mailto:" +
    personal.contact.email +
    "?subject=" +
    encodeURIComponent(values.subject || "Portfolio enquiry") +
    "&body=" +
    encodeURIComponent(
      values.message + "\n\nName: " + values.name + "\nEmail: " + values.email,
    );
  return (
    <GlassCard className="contact-form-card" hover={false}>
      <p className="section-eyebrow">COMMUNICATION TERMINAL / 01</p>
      <h3>Send me a message.</h3>
      <p>Tell me about your project, opportunity or collaboration.</p>
      {!isConfigured && (
        <p className="notice">
          Online delivery is not configured. You can open an email draft
          instead.
        </p>
      )}
      <form noValidate onSubmit={handleSubmit} aria-busy={isSubmitting}>
        <fieldset disabled={isSubmitting}>
          <legend className="sr-only">Contact information</legend>
          {[
            ["name", "Full name", "text"],
            ["email", "Email address", "email"],
            ["subject", "Subject", "text"],
            ["message", "Your message", "textarea"],
          ].map(([name, label, type]) => {
            const props = {
              id: "contact-" + name,
              name,
              value: values[name],
              onChange: handleChange,
              maxLength: CONTACT_LIMITS[name],
              required: true,
              "aria-invalid": !!errors[name],
              "aria-describedby": errors[name] ? "error-" + name : undefined,
            };
            return (
              <div className="contact-field" key={name}>
                <label htmlFor={props.id}>{label} *</label>
                {type === "textarea" ? (
                  <textarea {...props} rows={6} />
                ) : (
                  <input
                    {...props}
                    type={type}
                    autoComplete={
                      name === "name"
                        ? "name"
                        : name === "email"
                          ? "email"
                          : undefined
                    }
                  />
                )}{" "}
                {errors[name] && (
                  <small className="field-error" id={"error-" + name}>
                    {errors[name]}
                  </small>
                )}
              </div>
            );
          })}
          <small className="char-count">{values.message.length} / 2000</small>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="gotcha">Leave empty</label>
            <input
              id="gotcha"
              tabIndex={-1}
              autoComplete="off"
              name="_gotcha"
              value={values._gotcha}
              onChange={handleChange}
            />
          </div>
          {isConfigured && (
            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"} <Send size={17} />
            </Button>
          )}
          <Button
            href={mailto}
            variant={isConfigured ? "outline" : "primary"}
            fullWidth
          >
            <Mail size={17} /> Open email draft
          </Button>
          <button type="button" className="text-button" onClick={resetForm}>
            Reset form
          </button>
        </fieldset>
        <p role="status" className={"form-status " + status.type}>
          {status.message}
        </p>
        <small>
          Contact form submissions are processed by Formspree when configured.
          Email drafts open in your own email application.
        </small>
      </form>
    </GlassCard>
  );
}
