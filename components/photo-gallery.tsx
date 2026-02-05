'use client'

import { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function PhotoGallery() {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const weeks = [
    { week: 1, photoCount: 10 },  
    { week: 2, photoCount: 11 },  
    { week: 3, photoCount: 12 },  
    { week: 4, photoCount: 8 },  
    { week: 5, photoCount: 5 },  
    { week: 6, photoCount: 6 }, 
    { week: 7, photoCount: 7 }, 
    { week: 8, photoCount: 9 },  
    { week: 9, photoCount: 9 },  
    { week: 10, photoCount: 6 }, 
    { week: 11, photoCount: 7 },
    { week: 12, photoCount: 14 },
  ]

  const currentWeek = weeks.find((w) => w.week === selectedWeek) || weeks[0]

  const photoUrls = useMemo(() => {
    const urls = Array.from({ length: currentWeek.photoCount }, (_, i) => 
      `/week-${selectedWeek}/photo-${i + 1}.jpg`
    )
    return mounted ? shuffleArray(urls) : urls
  }, [selectedWeek, currentWeek.photoCount, mounted])

  const handleImageError = (src: string) => {
    setImageErrors(prev => new Set(prev).add(src))
    console.error(`Failed to load image: ${src}`)
    console.log('Check if file exists at: public' + src)
  }

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            Visual Journey
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              12 Weeks
            </span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Explore the documented journey across all 12 weeks
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-border shadow-lg sticky top-24">
              <h3 className="font-bold text-lg mb-4 text-foreground">Select Week</h3>
              <div className="grid grid-cols-4 gap-2 max-h-96 overflow-y-auto">
                {weeks.map((w) => (
                  <button
                    key={w.week}
                    onClick={() => setSelectedWeek(w.week)}
                    className={`aspect-square rounded-lg font-bold text-sm transition-all ${
                      selectedWeek === w.week
                        ? 'bg-primary text-primary-foreground shadow-lg scale-110'
                        : 'bg-muted hover:bg-muted/70 text-foreground'
                    }`}
                  >
                    {w.week}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-border overflow-hidden">
              <div className="mb-6">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="text-3xl font-bold text-foreground">Week {selectedWeek}</h3>
                  <span className="text-2xl font-black text-primary">
                    {currentWeek.photoCount} {currentWeek.photoCount === 1 ? 'Photo' : 'Photos'}
                  </span>
                </div>
                {currentWeek.photoCount > 0 && (
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-300"
                      style={{
                        width: `${Math.min((currentWeek.photoCount / 20) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                )}
              </div>

              {currentWeek.photoCount > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {photoUrls.map((src, i) => (
                    <div
                      key={`${selectedWeek}-${i}`}
                      className="aspect-square rounded-xl overflow-hidden group cursor-pointer hover:shadow-lg transition-all transform hover:scale-105 relative bg-gray-100 dark:bg-gray-700"
                    >
                      {imageErrors.has(src) ? (
                        <div className="w-full h-full flex flex-col items-center justify-center text-red-500">
                          <span className="text-4xl mb-2">⚠️</span>
                          <span className="text-xs text-center px-2">
                            Image not found<br/>
                            <code className="text-[10px]">{src}</code>
                          </span>
                        </div>
                      ) : (
                        <Image
                          src={src}
                          alt={`Week ${selectedWeek} Photo ${i + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          onError={() => handleImageError(src)}
                        />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📷</div>
                  <p className="text-foreground/50">No photos uploaded for this week yet</p>
                  <p className="text-sm text-foreground/30 mt-2">
                    Update photoCount in PhotoGallery.tsx
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}