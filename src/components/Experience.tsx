import Image from "next/image"
import experiencesData from "@/data/experiences.json" with { type: "json" }

interface Experiences {
  logo: string | null
  company: string
  location: string
  position: string
  responsibilities: Responsibilities[]
  startDate: string
  endDate: string
}

interface Responsibilities {
  description: string
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-dark w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:1.2s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Experience</h2>
        </div>
        <div className="flex flex-col gap-4">
          {experiencesData.map((experience: Experiences, index: number) => (
            <div key={index} className="bg-dark-light grid grid-cols-1 lg:grid-cols-6 justify-between w-full min-h-14 rounded-xl p-6 gap-4">
              <div className="flex h-fit order-1 lg:order-none">
                {experience.logo
                  ?
                  <Image
                    src={experience.logo}
                    width={100}
                    height={100}
                    alt={experience.company}
                    className="object-cover rounded-2xl aspect-square"
                  />
                  :
                  <div className="bg-highlight w-[100px] h-[100px] rounded-2xl aspect-square"></div>
                }
              </div>
              <div className="flex flex-col lg:col-span-4 w-full order-3 lg:order-none gap-4">
                <h1 className="font-bold text-2xl text-accent">{experience.position} | {experience.company}, {experience.location}</h1>
                <ul className="text-white list-disc ml-4">
                  {experience.responsibilities.map((responsibilitie: Responsibilities, index: number) => (
                    <li key={index}>
                      <p className="text-base text-white">
                        {responsibilitie.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex order-2 lg:order-none">
                <p className="text-base text-white text-right">{experience.startDate} - {experience.endDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}