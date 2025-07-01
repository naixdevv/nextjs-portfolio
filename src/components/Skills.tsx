import Image from "next/image"

interface Skills {
  src: string
  label: string
  alt: string
}

export default function SkillsSection() {
  const skills: Skills[] = [
    { src: "/icon/html.svg", label: "HTML", alt: "HTML Icon" },
    { src: "/icon/css.svg", label: "CSS", alt: "CSS Icon" },
    { src: "/icon/javascript.svg", label: "JavaScript", alt: "JavaScript Icon" },
    { src: "/icon/typescript.svg", label: "TypeScript", alt: "TypeScript Icon" },
    { src: "/icon/reactjs.svg", label: "React.js", alt: "React.js Icon" },
    { src: "/icon/nextjs.svg", label: "Next.js", alt: "Next.js Icon" },
    { src: "/icon/vuejs.svg", label: "Vue.js", alt: "Vue.js Icon" },
    { src: "/icon/nuxtjs.svg", label: "Nuxt.js", alt: "Nuxt.js Icon" },
    { src: "/icon/expo.svg", label: "Expo", alt: "Expo Icon" },
    { src: "/icon/laravel.svg", label: "Laravel", alt: "Laravel Icon" },
    { src: "/icon/tailwindcss.svg", label: "TailwindCSS", alt: "TailwindCSS Icon" },
    { src: "/icon/bootstrap.svg", label: "Bootstrap", alt: "Bootstrap Icon" },
    { src: "/icon/primevue.svg", label: "Primevue", alt: "Primevue Icon" },
    { src: "/icon/postman.svg", label: "Postman", alt: "Postman Icon" }
  ]

  return (
    <section id="skills" className="bg-[url('/background/stacked-waves-haikei-2.svg')] bg-no-repeat bg-cover w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:0.9s] gap-4">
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