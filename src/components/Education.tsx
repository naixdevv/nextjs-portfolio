import Image from "next/image"

export default function EducationSection() {
  return (
    <section id="education" className="bg-accent w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:1.5s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Education</h2>
        </div>
        <div className="flex flex-col gap-4">
          <div className="bg-dark grid lg:flex w-full min-h-14 rounded-xl p-10 gap-6">
            <div className="flex w-fit h-fit">
              <Image
                src="/file/pnu.png"
                width={100}
                height={100}
                alt="PNU Logo"
                className="w-auto h-auto object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-bold text-2xl text-accent">Princess of Naradhiwas University</h1>
              <h2 className="text-xl text-white">Bachelor of Business Administration (B.B.A.) in Information Technology Management, Narathiwat</h2>
              <p className="text-gray-400">Faculty of Management Science, GPA 3.02</p>
              <p className="text-gray-400">2015 - 2019</p>
              <p className="text-gray-400">Relevant coursework: Web Programming, Database Systems, IT Project Management</p>
              <p className="text-gray-400">Capstone Project: E-commerce Application using Expo, Laravel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}