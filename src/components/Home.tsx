import Image from "next/image"
import { ArrowDownToLine } from "lucide-react"

export default function HomeSection() {
  return (
    <section id="home" className="bg-[url('/background/stacked-waves-haikei-1.svg')] bg-no-repeat bg-cover w-full h-fit pt-22 pb-6 px-6 md:scroll-mt-18">
      <div className="grid justify-center w-full gap-4">
        <div className="flex justify-center">
          <Image
            src="/file/my-profile.jpg"
            width={200}
            height={200}
            alt="My Profile"
            className="object-cover border-4 border-highlight rounded-full aspect-square"
          />
        </div>
        <div className="grid justify-center gap-2">
          <h1 className="font-bold text-5xl text-white text-center">Hi, I'm Supanai 👋</h1>
          <p className="text-white text-center">
            I'm Front-End Developer (React.js, Next.js, Vue.js, Nuxt.js)
          </p>
          <div className="flex justify-center gap-2">
            <a href="/cv/supanai_resume.pdf" download="supanai_reseme.pdf">
              <button className="flex items-center bg-dark/50 text-white w-fit h-12 p-4 border border-highlight rounded-2xl gap-2 transition duration-500 ease-in-out transform hover:scale-105">
                Download CV
                <ArrowDownToLine />
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}