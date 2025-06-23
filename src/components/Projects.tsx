// import Image from "next/image"

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-accent w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Projects</h2>
        </div>
        <div className="grid md:flex w-full">
          <div className="bg-dark-light w-full min-h-14 rounded-t-xl md:rounded-l-xl md:rounded-tr-none p-6">
            {/* <Image
              src="/blob-haikei.svg"
              width={200}
              height={200}
              alt="Thumbnail"
              className="w-full h-full md:h-fit object-cover rounded-xl aspect-video transition duration-500 ease-in-out transform hover:scale-105"
            /> */}
            <div className="bg-highlight w-full h-full md:h-fit rounded-xl aspect-video"></div>
          </div>
          <div className="bg-dark w-full min-h-14 rounded-b-xl md:rounded-r-xl md:rounded-bl-none p-6">
            <div className="grid gap-4">
              <h1 className="font-bold text-2xl text-accent">
                The standard Lorem Ipsum passage, used since the 1500s
              </h1>
              <p className="text-base text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <div className="flex flex-wrap gap-2">
                <div className="bg-dark-light py-1 px-4 rounded-2xl">
                  <p className="text-sm text-white">React.js</p>
                </div>
                <div className="bg-dark-light py-1 px-4 rounded-2xl">
                  <p className="text-sm text-white">Vue.js</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}