'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'

export function BrandsServiced() {
  const brands = [
    { name: 'Toyota', color: '#EB0A14' },
    { name: 'Honda', color: '#CC0000' },
    { name: 'BMW', color: '#0066B3' },
    { name: 'Mercedes', color: '#0D4C92' },
    { name: 'Nissan', color: '#C30000' },
  ]

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SplitReveal as="h2" className="text-3xl font-bold mb-4">
            Brands We Service
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-muted">
            We work on all major car brands and models
          </SplitReveal>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-center">
              <span
                className="text-2xl md:text-3xl font-bold"
                style={{ color: brand.color }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}