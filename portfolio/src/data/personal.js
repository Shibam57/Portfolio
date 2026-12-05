import { getAssetUrl } from "../utils/assetUrl";
export const personal = {
  name: "Shibam Samanta",
  firstName: "Shibam",
  title: "Full Stack Developer",
  headline: "Building modern digital experiences.",
  roles: ["MERN Stack Developer", "React Developer", "Creative Developer"],
  bio: "Full stack developer specializing in the MERN stack. I build responsive applications, REST APIs, authentication systems and real-time experiences, with a focus on clean interfaces and maintainable code.",
  image: getAssetUrl("images/profile/profile.webp"),
  resume: "/documents/resume.pdf",
  contact: {
    email: "shibamsamantascience@gmail.com",
    phone: "+91 96411 51643",
    phoneHref: "tel:+919641151643",
  },
  location: {
    city: "Kolkata",
    country: "India",
    display: "West Bengal, India",
  },
  availability: { openToWork: true },
  social: {
    github: "https://github.com/Shibam57",
    linkedin: "https://www.linkedin.com/in/shibam-samanta-765698292/",
  },
};
