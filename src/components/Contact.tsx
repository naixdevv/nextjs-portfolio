import { Mail, MapPin } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[url('/background/stacked-waves-haikei-3.svg')] bg-no-repeat bg-cover w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:1.8s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Contact Me</h2>
        </div>
        <p className="text-white text-center">
          I'm always open to new opportunities, collaborations, or just a friendly chat.  
          Whether you're looking for a developer, have a question, or simply want to connect.
        </p>
        <div className="grid justify-center w-full gap-2">
        <p className="flex text-white text-center gap-1"><Mail /> supanai.h@gmail.com</p>
          <p className="flex text-white text-center gap-1"><MapPin /> Bangkok, Thailand</p>
        </div>
      </div>
    </section>
  )
}