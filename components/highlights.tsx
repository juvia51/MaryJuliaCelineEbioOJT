'use client'

import { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { Camera, Laugh, Sparkles, Heart, Coffee, Users } from 'lucide-react'

// Utility to shuffle an array
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function Highlights() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const categories = [
    { id: 'all', label: 'All Moments', icon: Sparkles },
    { id: 'bloopers', label: 'Bloopers', icon: Laugh },
    { id: 'team', label: 'Team Bonding', icon: Users },
    { id: 'breaks', label: 'Break Time', icon: Coffee },
    { id: 'favorites', label: 'Favorites', icon: Heart },
  ]

  const photoCounts = {
    bloopers: 9, 
    team: 14,      
    breaks: 12,    
    favorites: 9, 
  }

  const allHighlights = useMemo(() => {
    const photos: Array<{
      id: number
      src: string
      category: string
    }> = []

    let idCounter = 1

    for (let i = 1; i <= photoCounts.bloopers; i++) {
      photos.push({
        id: idCounter++,
        src: `/highlights/bloopers/photo-${i}.jpg`,
        category: 'bloopers',
      })
    }

    for (let i = 1; i <= photoCounts.team; i++) {
      photos.push({
        id: idCounter++,
        src: `/highlights/team/photo-${i}.jpg`,
        category: 'team',
      })
    }

    for (let i = 1; i <= photoCounts.breaks; i++) {
      photos.push({
        id: idCounter++,
        src: `/highlights/breaks/photo-${i}.jpg`,
        category: 'breaks',
      })
    }

    for (let i = 1; i <= photoCounts.favorites; i++) {
      photos.push({
        id: idCounter++,
        src: `/highlights/favorites/photo-${i}.jpg`,
        category: 'favorites',
      })
    }

    return mounted ? shuffleArray(photos) : photos
  }, [photoCounts, mounted])

  const filteredHighlights =
    selectedCategory === 'all'
      ? allHighlights
      : allHighlights.filter((h) => h.category === selectedCategory)

  const handleImageError = (src: string) => {
    setImageErrors(prev => new Set(prev).add(src))
    console.error(`Failed to load image: ${src}`)
    console.log('Check if file exists at: public' + src)
  }

  return (
    <section id="highlights" className="py-20 px-4 bg-gradient-to-b from-muted/10 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent font-semibold rounded-full text-sm mb-6">
            <Camera className="w-4 h-4" />
            Special Moments
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            Behind the
            <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Scenes
            </span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Bloopers, team moments, and unforgettable memories from my intern journey
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white border-2 border-border text-foreground hover:border-primary/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {cat.label}
              </button>
            )
          })}
        </div>

        <div className="text-center mb-8">
          <p className="text-lg font-semibold text-foreground/70">
            Showing {filteredHighlights.length}{' '}
            {filteredHighlights.length === 1 ? 'photo' : 'photos'}
          </p>
        </div>

        {filteredHighlights.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredHighlights.map((highlight) => (
              <div
                key={highlight.id}
                className="group relative bg-white rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  {imageErrors.has(highlight.src) ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-red-500">
                      <span className="text-4xl mb-2">⚠️</span>
                      <span className="text-xs text-center px-2">
                        Image not found<br/>
                        <code className="text-[10px]">{highlight.src}</code>
                      </span>
                    </div>
                  ) : (
                    <>
                      <Image
                        src={highlight.src}
                        alt={`${highlight.category} photo`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        onError={() => handleImageError(highlight.src)}
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-foreground capitalize">
                        {highlight.category}
                      </div>
                    </>
                  )}
                </div>

                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📸</div>
            <p className="text-xl text-foreground/50 font-semibold mb-2">
              No photos in this category yet
            </p>
            <p className="text-sm text-foreground/30">
              Add photos to public/highlights/{selectedCategory}/ folder
            </p>
          </div>
        )}

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.slice(1).map((cat) => {
            const Icon = cat.icon
            const count = allHighlights.filter((h) => h.category === cat.id).length
            return (
              <div
                key={cat.id}
                className="bg-white rounded-xl p-6 border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-black text-foreground mb-1">{count}</div>
                <div className="text-sm text-foreground/60 font-medium">{cat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}