export const siteConfig = {
  name: "Shibam Samanta",
  url: import.meta.env.VITE_SITE_URL || "",
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || "",
  features: {
    enable3D: true,
    enableAnimations: true,
    enableParticles: true,
    enableCustomCursor: true,
    enableScrollProgress: true,
    enableBackToTop: true,
    enableContactForm: true,
  },
};
