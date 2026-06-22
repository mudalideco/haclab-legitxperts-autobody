'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MapPin } from 'lucide-react'

const areas = ['Kyanja', 'Kisaasi', 'Ntinda', 'Kololo', 'Kamwokya', 'Nakawa', 'Bugolobi', 'Kampala Central']

export function ServiceAreas() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Areas We Serve
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            We bring our services to customers across Kampala
          </SplitReveal>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {areas.map((area, index) => (
              <div key={index} className="flex items-center gap-2 p-4 bg-white rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{area}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center p-6 bg-white rounded-2xl">
            <p className="text-muted">
              Not sure if we service your area? Call us at{' '}
              <a href="tel:+256700896766" className="text-primary font-semibold hover:underline">
                +256 700 896 766
              </a>{' '}
              to confirm coverage.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}