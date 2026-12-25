import type { EducationItem, NavItem, Skill } from "@/types/portfolio"

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

export const PROFILE = {
  name: "Supanai Hilmee",
  shortName: "Supanai",
  birthYear: 1997,
  role: "Front-End Developer",
  tagline: "Crafting fast, accessible, and pixel-perfect web experiences with modern JavaScript frameworks.",
  avatar: "/file/profile.png",
  cvUrl: "/cv/supanai_resume.pdf",
  cvFilename: "supanai_resume.pdf",
  email: "supanai.h@gmail.com",
  location: "Bangkok, Thailand",
  github: "https://github.com/naixdevv",
  linkedin: "https://www.linkedin.com/in/supanai-hilmee-bb0b5b361",
  about:
    "Front-End & Flutter Mobile Developer with 7 years of experience in building responsive web and cross-platform mobile applications using Flutter, React.js, and Vue.js. Dedicated to writing clean, maintainable code and delivering high-quality UI/UX through modern frameworks. Strong team player with an eye for detail and a drive for continuous improvement.",
  highlights: [
    { label: "Experience", value: "7+ Years" },
    { label: "Core Stack", value: "Flutter · React · Vue" },
    { label: "Focus", value: "Clean UI & DX" },
  ],
}

export const SKILLS: Skill[] = [
  { src: "/icon/html.svg", label: "HTML5", alt: "HTML Icon", category: "Frontend" },
  { src: "/icon/css.svg", label: "CSS3", alt: "CSS Icon", category: "Styling & UI" },
  { src: "/icon/javascript.svg", label: "JavaScript", alt: "JavaScript Icon", category: "Frontend" },
  { src: "/icon/typescript.svg", label: "TypeScript", alt: "TypeScript Icon", category: "Frontend" },
  { src: "/icon/reactjs.svg", label: "React.js", alt: "React.js Icon", category: "Frontend" },
  { src: "/icon/nextjs.svg", label: "Next.js", alt: "Next.js Icon", category: "Frontend", invertOnDark: true },
  { src: "/icon/vuejs.svg", label: "Vue.js", alt: "Vue.js Icon", category: "Frontend" },
  { src: "/icon/nuxtjs.svg", label: "Nuxt.js", alt: "Nuxt.js Icon", category: "Frontend" },
  { src: "/icon/expo.svg", label: "Expo", alt: "Expo Icon", category: "Frontend", invertOnDark: true },
  { src: "/icon/flutter.svg", label: "Flutter (iOS & Android)", alt: "Flutter Mobile Icon", category: "Frontend" },
  { src: "/icon/tailwindcss.svg", label: "Tailwind CSS", alt: "TailwindCSS Icon", category: "Styling & UI" },
  { src: "/icon/bootstrap.svg", label: "Bootstrap", alt: "Bootstrap Icon", category: "Styling & UI" },
  { src: "/icon/primevue.svg", label: "PrimeVue", alt: "PrimeVue Icon", category: "Styling & UI" },
  { src: "/icon/laravel.svg", label: "Laravel", alt: "Laravel Icon", category: "Backend & Tools" },
  { src: "/icon/nodejs.svg", label: "Node.js", alt: "Node.js Icon", category: "Backend & Tools" },
  { src: "/icon/firebase.svg", label: "Firebase", alt: "Firebase Icon", category: "Backend & Tools" },
  { src: "/icon/websocket.svg", label: "WebSocket", alt: "WebSocket Icon", category: "Backend & Tools" },
  { src: "/icon/postman.svg", label: "Postman", alt: "Postman Icon", category: "Backend & Tools" },
  { src: "/icon/ai.svg", label: "AI", alt: "AI Icon", category: "Backend & Tools" },
]

export const EDUCATION: EducationItem = {
  logo: "/file/pnu.png",
  institution: "Princess of Naradhiwas University",
  degree: "Bachelor of Business Administration (B.B.A.) in Information Technology Management, Narathiwat",
  faculty: "Faculty of Management Science",
  gpa: "3.02",
  period: "2015 – 2019",
  coursework: ["Web Programming", "Database Systems", "IT Project Management"],
  capstone: "E-commerce Application using Expo & Laravel",
}
