import type { Metadata } from "next"
import { notFound } from "next/navigation"
import FitForThemShowcase from "@/components/projects/FitForThemShowcase"
import HafizFlowShowcase from "@/components/projects/HafizFlowShowcase"
import { PROJECT_WALKTHROUGHS } from "@/data/projectWalkthroughs"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return Object.keys(PROJECT_WALKTHROUGHS).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECT_WALKTHROUGHS[slug as keyof typeof PROJECT_WALKTHROUGHS]

  if (!project) {
    return { title: "Project Not Found" }
  }

  return {
    title: `${project.name} — Screen Walkthrough`,
    description: project.summary.en,
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = PROJECT_WALKTHROUGHS[slug as keyof typeof PROJECT_WALKTHROUGHS]

  if (!project) {
    notFound()
  }

  if (project.slug === "hafiz-flow") {
    return <HafizFlowShowcase project={project} />
  }

  return <FitForThemShowcase project={project} />
}
