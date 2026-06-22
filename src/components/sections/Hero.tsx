'use client'

import Image from 'next/image'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
          alt="Clean luxury car after professional wash service"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/70 to-primary/20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <SplitReveal as="h1" className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
            Expert Auto Body Care & Car Wash
          </SplitReveal>

          <SplitReveal as="p" type="words" stagger={0.03} duration={0.5} className="text-xl sm:text-2xl text-muted mb-8 max-w-2xl mx-auto">
            Professional detailing, ceramic coating, and deep cleaning services in Kyanja. Your car deserves showroom shine.
          </SplitReveal>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-xl font-semibold text-lg hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Book Your Wash
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </MagneticButton>

            <a
              href="#services"
              className="inline-flex items-center px-8 py-4 bg-surface border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary/5 transition-all duration-300"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}