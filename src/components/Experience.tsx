import Image from "next/image"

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
  const experiences: Experiences[] = [
    {
      logo: "/file/lemonaide-thailand.jpg",
      company: "Lemon-Aide (Thailand) Co., Ltd.",
      location: "Bangkok",
      position: "Front-End Developer",
      responsibilities: [
        { description: "Translated UI designs from Figma into functional, pixel-perfect front-end code." },
        { description: "Developed and maintained CRM and CMS systems using Vue.js, Nuxt.js, TailwindCSS, and PrimeVue." },
        { description: "Ensured responsive design across various devices and screen sizes for a seamless user experience." },
        { description: "Implemented new features and made enhancements based on client and product requirements." },
        { description: "Maintained clean, efficient, and well-structured code while monitoring system performance." },
        { description: "Collaborated effectively with Product Managers, QA Engineers, Backend Developers, and UX/UI Designers." },
        { description: "Mentored and supported intern developers by assigning tasks and guiding them through their projects." }
      ],
      startDate: "August 2022",
      endDate: "May 2025"
    },
    {
      logo: null,
      company: "Noob Corporation (Thailand) Co., Ltd.",
      location: "Bangkok",
      position: "Full-Stack Developer",
      responsibilities: [
        { description: "Developed web and mobile applications based on Figma designs, ensuring accuracy and responsiveness." },
        { description: "Built and maintained social media and entertainment platforms supporting video and image content." },
        { description: "Implemented systems using modern technologies such as Next.js, Expo, Laravel, Tailwind CSS, Socket.io, and Node.js." },
        { description: "Developed new features and modified existing ones based on user requirements and feedback." },
        { description: "Ensured cross-device responsive design for seamless user experience." },
        { description: "Worked fully remotely, collaborating with the team in a 100% work-from-home environment." }
      ],
      startDate: "July 2020",
      endDate: "July 2022"
    },
    {
      logo: "/file/pinsouq.jpg",
      company: "HAS ORDER COMPANY LIMITED",
      location: "Yala",
      position: "Front-End Developer - Cooperative Education",
      responsibilities: [
        { description: "Designed user interface for the shopping cart functionality." },
        { description: "Designed user interface for the order management system." },
        { description: "Designed user interface for the product review feature." },
        { description: "Collaborated closely with the design team to ensure consistency and usability." }
      ],
      startDate: "August 2018",
      endDate: "December 2018"
    },
  ]
  return (
    <section id="experience" className="bg-dark w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:1.2s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Experience</h2>
        </div>
        <div className="flex flex-col gap-4">
          {experiences.map((experience: Experiences, index: number) => (
            <div key={index} className="bg-dark-light grid lg:flex justify-between w-full min-h-14 rounded-xl p-6 gap-4">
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
              <div className="flex flex-col lg:w-2/4 xl:w-2/3 order-3 lg:order-none gap-4">
                <h1 className="font-bold text-2xl text-accent">{experience.position} | {experience.company}, {experience.location}</h1>
                <ul className="text-white list-disc">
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