import Image from "next/image"
import { Monitor } from "lucide-react"

interface Projects {
  thumbnail: string
  alt: string
  link: string
  title: string
  description: string
  tech: string[]
}

export default function ProjectsSection() {
  const projects: Projects[] = [
    {
      thumbnail: "/thumbnail/bodycalc.png",
      alt: "BodyCalc Thumbnail",
      link: "https://body-calc-naixdevvs-projects.vercel.app",
      title: "BodyCalc",
      description: "This project is designed to help users understand and calculate key health indicators—BMI (Body Mass Index), BMR (Basal Metabolic Rate), and TDEE (Total Daily Energy Expenditure). By inputting basic personal data such as weight, height, age, gender, and activity level, users can quickly receive detailed insights into their current health status. \nThe goal of this project is to provide a simple yet informative tool that promotes better health awareness and supports more effective nutrition or fitness planning.",
      tech: ["Next.js", "TailwindCSS", "Motion"]
    }
  ]

  return (
    <section id="projects" className="bg-accent w-full h-fit p-6 lg:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Projects</h2>
        </div>
        {projects.map((item: Projects, index: number) => (
          <div key={index} className="grid lg:flex w-full">
            <div className="flex flex-col items-center justify-center bg-dark-light w-full min-h-14 rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none p-6 gap-2">
              <Image
                src={item.thumbnail}
                width={200}
                height={200}
                alt={item.thumbnail}
                className="w-full h-full lg:h-fit object-cover rounded-xl aspect-video transition duration-500 ease-in-out transform hover:scale-105"
              />
              <a href={item.link} target="_blank">
                <button className="bg-dark py-1 px-4 border border-white rounded-2xl">
                  <p className="flex items-center text-sm text-white gap-1"><Monitor />Live Demo</p>
                </button>
              </a>
            </div>
            <div className="bg-dark w-full min-h-14 rounded-b-xl lg:rounded-r-xl lg:rounded-bl-none p-6">
              <div className="grid gap-4">
                <h1 className="font-bold text-2xl text-accent">
                  {item.title}
                </h1>
                <p className="text-base text-white">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tech.map((skill: string, index: number) => (
                    <div key={index} className="bg-dark-light py-1 px-4 rounded-2xl">
                      <p className="text-sm text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}