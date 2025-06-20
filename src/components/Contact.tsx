import { Mail, MapPin } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[url('/stacked-waves-haikei-3.svg')] bg-no-repeat bg-cover w-full h-fit p-6 scroll-mt-22">
      <div className="grid grid-cols-1 justify-center w-full gap-4">
        <h2 className="font-bold text-2xl text-white text-center">Contact Me</h2>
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