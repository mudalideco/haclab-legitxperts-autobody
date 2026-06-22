'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import Image from 'next/image'

const galleryImages = [
  {
    before: 'https://images.unsplash.com/photo-1605733513597-5b9ae4b2a72f?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    service: 'Full Detailing'
  },
  {
    before: 'https://images.unsplash.com/photo-1580274419277-3a4a5f2d1a4d?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1503376974236-9e9d5c9e1c4a?w=800&q=80',
    service: 'Ceramic Coating'
  },
  {
    before: 'https://images.unsplash.com/photo-1601362890702-f56e3f6a3f3a?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1589364383774-4e4d23a0b6f3?w=800&q=80',
    service: 'Interior Deep Clean'
  }
]

export function BeforeAfterGallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Before & After Transformations
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            See the magic we create every day at LegitXperts
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((item, index) => (
            <div key={index} className="group">
              <div className="relative mb-4 overflow-hidden rounded-2xl">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Image
                      src={item.before}
                      alt="Before service"
                      width={400}
                      height={300}
                      className="object-cover w-full h-48 group-hover:opacity-75 transition-opacity"
                    />
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Before</span>
                  </div>
                  <div>
                    <Image
                      src={item.after}
                      alt="After service"
                      width={400}
                      height={300}
                      className="object-cover w-full h-48 group-hover:opacity-75 transition-opacity"
                    />
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">After</span>
                  </div>
                </div>
              </div>
              <h3 className="font-bold text-lg text-foreground">{item.service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}