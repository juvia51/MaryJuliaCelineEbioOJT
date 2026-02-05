import { Hero } from '@/components/hero'
import { PhotoGallery } from '@/components/photo-gallery'
import { Timeline } from '@/components/timeline'
import { Highlights } from '@/components/highlights'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navigation />
      <Hero />
      <PhotoGallery />
      <Timeline />
      <Highlights />
      <Footer />
    </main>
  )
}