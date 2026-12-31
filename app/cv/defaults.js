import { content, profile } from "../data/content";

const uid = () => Math.random().toString(36).slice(2, 9);

export const defaultSections = [
  { key: "summary", visible: true },
  { key: "experience", visible: true },
  { key: "education", visible: true },
  { key: "skills", visible: true },
  { key: "projects", visible: true },
  { key: "languages", visible: true },
  { key: "certifications", visible: false },
];

export const defaultDesign = {
  template: "modern",
  accent: "#0891b2",
  font: "Inter",
  sizeScale: 1,
  density: "normal",
  paper: "A4",
  showPhoto: true,
  photoShape: "circle",
  showSkillLevels: true,
  showQR: true,
  qrUrl: "https://faycalhabibahmat.is-a.dev/",
};

export const blankCV = () => ({
  profile: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    github: "",
    linkedin: "",
    photo: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  certifications: [],
});

// Le CV préchargé vient de la même source que le portfolio : rien à tenir à jour en double.
const cv = content.fr;

export const faycalPreset = () => ({
  profile: {
    fullName: profile.name,
    title: "Développeur Full Stack & IA",
    email: profile.email,
    phone: profile.phones.join(" / "),
    address: "N'Djamena, Tchad",
    website: profile.url,
    github: profile.github,
    linkedin: profile.linkedin,
    photo: profile.photo,
    summary: cv.about.join(" "),
  },
  experience: cv.experience.map((e) => ({
    id: uid(),
    role: e.title,
    company: e.org,
    location: "N'Djamena, Tchad",
    start: e.period,
    end: "",
    description: "",
    achievements: e.text,
  })),
  education: cv.education.map((e) => ({
    id: uid(),
    degree: e.title,
    school: e.org,
    start: e.period,
    end: "",
    description: e.text,
  })),
  skills: cv.skills
    .slice(0, -1)
    .flatMap(([, list]) => list.split(", "))
    .map((name) => ({ id: uid(), name, level: 4 })),
  languages: [
    { id: uid(), name: "Français", level: "Courant" },
    { id: uid(), name: "Anglais", level: "Intermédiaire" },
    { id: uid(), name: "Arabe", level: "Intermédiaire" },
  ],
  projects: cv.featured.map((p) => ({
    id: uid(),
    name: p.name,
    description: p.summary,
    tools: p.stack.join(", "),
    link: p.href || "",
  })),
  certifications: [],
});
