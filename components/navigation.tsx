'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            My Intern Journey
          </div>

          <div className="hidden md:flex gap-8">
            <a
              href="#gallery"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Gallery
            </a>
            <a
              href="#timeline"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Timeline
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            <a
              href="#gallery"
              className="text-foreground hover:text-primary transition-colors font-medium block"
            >
              Gallery
            </a>
            <a
              href="#timeline"
              className="text-foreground hover:text-primary transition-colors font-medium block"
            >
              Timeline
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
