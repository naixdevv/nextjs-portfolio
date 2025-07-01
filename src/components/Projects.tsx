"use client"

// import { useState } from "react"
import Image from "next/image"
import { Monitor } from "lucide-react"
import projectsData from "@/data/projects.json" with { type: "json" }

interface Projects {
  thumbnail: string
  alt: string
  link: string
  title: string
  description: string
  tech: Tech[]
  files: Files[]
}

interface Tech {
  label: string
  icon: string
  alt: string
}

interface Files {
  src: string
  alt: string
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-accent w-full h-fit p-6 lg:scroll-mt-18">
      <div className="grid grid-cols-1 justify-center w-full animate-slide-up-fade [animation-delay:0.6s] gap-4">
        <div className="flex items-center justify-center h-12">
          <h2 className="font-bold text-2xl text-white">Projects</h2>
        </div>
        {projectsData.map((item: Projects, index: number) => (
          <div key={index} className="grid lg:flex w-full">
            <div className="flex flex-col items-center justify-center bg-dark-light w-full min-h-14 rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none p-6 gap-2">
              <Image
                src={item.thumbnail}
                width={200}
                height={200}
                alt={item.thumbnail}
                className="bg-dark w-full h-full lg:h-fit object-contain rounded-xl aspect-video"
              />
              {item.link && (
                <a href={item.link} target="_blank">
                  <button className="bg-dark py-1 px-4 border border-white rounded-2xl">
                    <p className="flex items-center text-sm text-white gap-1"><Monitor />Live Demo</p>
                  </button>
                </a>
              )}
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
                  {item.tech.map((tech: Tech, index: number) => (
                    <div key={index} className="flex items-center bg-dark-light py-1 px-2 rounded-2xl gap-1">
                      <Image
                        src={tech.icon}
                        width={20}
                        height={20}
                        alt={tech.alt}
                        className="aspect-square"
                      />
                      <p className="text-sm text-white">{tech.label}</p>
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