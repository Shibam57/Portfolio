import { useRef, useState } from "react";
import { initialContactValues, validateContactForm } from "@/utils/validation";
import {
  sendContactMessage,
  isContactConfigured,
} from "@/services/contactService";
export function useContactForm() {
  const [values, setValues] = useState({ ...initialContactValues });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const lock = useRef(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((v) => ({ ...v, [name]: undefined }));
    setStatus({ type: "idle", message: "" });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (lock.current) return;
    const form = e.currentTarget;
    const errors = validateContactForm(values);
    setErrors(errors);
    if (Object.keys(errors).length) {
      form.elements.namedItem(Object.keys(errors)[0])?.focus();
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      return;
    }
    lock.current = true;
    setStatus({ type: "loading", message: "Sending message…" });
    try {
      const result = await sendContactMessage(values);
      setValues({ ...initialContactValues });
      setStatus({ type: "success", message: result.message });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to send message.",
      });
    } finally {
      lock.current = false;
    }
  };
  return {
    values,
    errors,
    status,
    isConfigured: isContactConfigured,
    isSubmitting: status.type === "loading",
    handleChange,
    handleSubmit,
    resetForm: () => {
      if (lock.current) return;
      setValues({ ...initialContactValues });
      setErrors({});
      setStatus({ type: "idle", message: "" });
    },
  };
}
