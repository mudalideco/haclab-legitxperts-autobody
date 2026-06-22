'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ArrowRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-6">
          Ready for Showroom Shine?
        </SplitReveal>
        <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Walk-ins welcome! No appointment necessary for basic services. Call or visit us today.
        </SplitReveal>

        <MagneticButton>
          <a
            href="tel:+256700896766"
            className="inline-flex items-center px-10 py-4 bg-white text-primary rounded-xl font-bold text-xl hover:bg-muted transition-colors shadow-lg"
          >
            Call +256 700 896 766
            <ArrowRight className="ml-2 w-6 h-6" />
          </a>
        </MagneticButton>
      </div>
    </section>
  )
}