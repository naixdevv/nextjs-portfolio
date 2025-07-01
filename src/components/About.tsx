export default function AboutSection() {
  return (
    <section id="about" className="bg-dark w-full h-fit p-6 md:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:0.3s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">About Me</h2>
        </div>
        <p className="text-white text-center">
          Front-End Developer with 5 years of experience in building responsive and interactive web applications using modern JavaScript frameworks such as React.js and Vue.js. Dedicated to writing clean, maintainable code and delivering high-quality UI/UX through modern frameworks. Strong team player with an eye for detail and a drive for continuous improvement.
        </p>
      </div>
    </section>
  )
}