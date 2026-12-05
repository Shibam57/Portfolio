export const CONTACT_LIMITS = {
  name: 80,
  email: 254,
  subject: 120,
  message: 2000,
};
export const initialContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};
export function normalizeContactValues(values) {
  return Object.fromEntries(
    Object.keys(initialContactValues).map((k) => [
      k,
      String(values[k] ?? "").trim(),
    ]),
  );
}
export function validateContactForm(values) {
  const v = normalizeContactValues(values);
  const e = {};
  if (v.name.length < 2 || v.name.length > 80)
    e.name = "Enter a name of 2–80 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) || v.email.length > 254)
    e.email = "Enter a valid email address.";
  if (v.subject.length < 3 || v.subject.length > 120)
    e.subject = "Enter a subject of 3–120 characters.";
  if (v.message.length < 10 || v.message.length > 2000)
    e.message = "Enter a message of 10–2000 characters.";
  return e;
}
