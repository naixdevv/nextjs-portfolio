"use client";

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

interface Sections {
  id: string
  label: string
}

export default function Header() {
  const sections: Sections[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ]
  const [isOpen, setIsOpen] = useState<boolean>(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleResize = () => {
      if (mediaQuery.matches) setIsOpen(false)
    }
    mediaQuery.addEventListener('change', handleResize)
    return () => mediaQuery.removeEventListener('change', handleResize)
  }, [])

  return (
    <header className="fixed top-4 flex items-center justify-center w-full px-6 z-[999]">
      <nav className="hidden md:flex bg-dark/80 backdrop-blur-sm rounded-4xl p-1 shadow-lg">
        <ul className="flex font-poppins">
          {sections.map((section: Sections) => (
            <li key={section.id} className="flex items-center justify-center h-12 p-3"><a href={`#${section.id}`} className="text-gray-300 hover:text-accent">{section.label}</a></li>
          ))}
        </ul>
      </nav>
      {!isOpen && (
        <button className="flex md:hidden items-center justify-center bg-dark/80 backdrop-blur-sm w-14 h-14 rounded-3xl p-1 ml-auto" onClick={() => setIsOpen(true)}>
          <Menu className="text-white w-8 h-8" />
        </button>
      )}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-dark/50"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-0 bg-dark/80 backdrop-blur-sm w-2/4 h-full p-6">
            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
              >
                <X className="text-white w-8 h-8" />
              </button>
            </div>
            <nav className="flex">
              <ul className="flex flex-col font-poppins">
                {sections.map((section: Sections) => (
                  <li key={section.id} className="h-12 p-3"><a href={`#${section.id}`} className="text-gray-300 hover:text-accent" onClick={() => setIsOpen(false)}>{section.label}</a></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}