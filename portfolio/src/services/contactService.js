import { siteConfig } from "@/config/site.config";
import {
  normalizeContactValues,
  validateContactForm,
} from "@/utils/validation";
const endpoint = siteConfig.contactFormEndpoint.trim();
export const isContactConfigured =
  /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+\/?$/.test(endpoint) &&
  !/\/(yourformid|yourrealid|placeholder)\/?$/i.test(endpoint);
export async function sendContactMessage(values) {
  if (!isContactConfigured)
    throw new Error(
      "Online delivery is not configured. Please email me directly.",
    );
  const v = normalizeContactValues(values);
  if (v._gotcha || Object.keys(validateContactForm(v)).length)
    throw new Error("Please check the form fields.");
  const body = new FormData();
  Object.entries(v).forEach(([k, value]) => body.append(k, value));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: controller.signal,
    });
    if (response.status === 429)
      throw new Error("Submission limit reached. Please email me directly.");
    if (!response.ok)
      throw new Error(
        "Message could not be submitted. Please email me directly.",
      );
    return {
      success: true,
      message: "Message accepted by the contact service.",
    };
  } catch (e) {
    if (e.name === "AbortError")
      throw new Error(
        "Request timed out. It may have been received; check before retrying.",
      );
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}
