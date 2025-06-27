import Image from "next/image"

interface Skills {
  src: string
  label: string
  alt: string
}

export default function SkillsSection() {
  const skills: Skills[] = [
    { src: "/html.svg", label: "HTML", alt: "HTML Icon" },
    { src: "/css.svg", label: "CSS", alt: "CSS Icon" },
    { src: "/javascript.svg", label: "JavaScript", alt: "JavaScript Icon" },
    { src: "/typescript.svg", label: "TypeScript", alt: "TypeScript Icon" },
    { src: "/reactjs.svg", label: "React.js", alt: "React.js Icon" },
    { src: "/nextjs.svg", label: "Next.js", alt: "Next.js Icon" },
    { src: "/vuejs.svg", label: "Vue.js", alt: "Vue.js Icon" },
    { src: "/nuxtjs.svg", label: "Nuxt.js", alt: "Nuxt.js Icon" },
    { src: "/laravel.svg", label: "Laravel", alt: "Laravel Icon" },
    { src: "/tailwindcss.svg", label: "TailwindCSS", alt: "TailwindCSS Icon" },
    { src: "/bootstrap.svg", label: "Bootstrap", alt: "Bootstrap Icon" },
    { src: "/primevue.svg", label: "Primevue", alt: "Primevue Icon" },
    { src: "/postman.svg", label: "Postman", alt: "Postman Icon" }
  ]

  return (
    <section id="skills" className="bg-[url('/stacked-waves-haikei-2.svg')] bg-no-repeat bg-cover w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Skills</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
          {skills.map((skill: Skills, index: number) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="flex justify-center">
                <Image
                  src={skill.src}
                  width={64}
                  height={64}
                  alt={skill.alt}
                  className="aspect-square transition duration-500 ease-in-out transform hover:scale-105"
                />
              </div>
              <p className="text-base text-white text-center">{skill.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}