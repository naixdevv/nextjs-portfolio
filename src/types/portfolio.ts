export type Locale = "en" | "th"

export type ProjectCategory = "web" | "mobile"

export interface NavItem {
  id: string
  label: string
}

export interface TechItem {
  label: string
  icon: string
  alt: string
}

export interface ProjectFile {
  src: string
  alt: string
}

export interface Project {
  slug?: string
  thumbnail: string
  alt: string
  link: string
  repo?: string
  category: ProjectCategory
  title: string
  description: string
  tech: TechItem[]
  files: ProjectFile[]
}

export interface Responsibility {
  description: string
}

export interface Experience {
  logo: string | null
  company: string
  location: string
  position: string
  responsibilities: Responsibility[]
  startDate: string
  endDate: string
}

export interface Skill {
  src: string
  label: string
  alt: string
  category: "Frontend" | "Styling & UI" | "Backend & Tools"
  invertOnDark?: boolean
}

export interface EducationItem {
  logo: string
  institution: string
  degree: string
  faculty: string
  gpa: string
  period: string
  coursework: string[]
  capstone: string
}
