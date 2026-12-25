import type { Metadata } from "next"
import CvView from "@/components/cv/CvView"

export const metadata: Metadata = {
  title: "CV / Resume",
  description:
    "Online Curriculum Vitae of Supanai Hilmee — Front-End & Flutter Mobile Developer with 7+ years of experience.",
}

export default function CvPage() {
  return <CvView />
}
