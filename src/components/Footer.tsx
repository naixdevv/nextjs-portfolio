import { Copyright, Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-dark w-full h-fit p-6">
      <div className="flex justify-center items-center">
        <p className="flex flex-wrap text-white gap-2"><Copyright /> 2025 | Designed and Coded with <Heart className="text-accent" /> by Supanai Hilmee</p>
      </div>
    </footer>
  )
}