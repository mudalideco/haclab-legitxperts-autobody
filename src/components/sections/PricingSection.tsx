'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { Check } from 'lucide-react'

interface Package {
  name: string
  price: string
  features: string[]
  popular?: boolean
}

const packages: Package[] = [
  {
    name: 'Basic Wash',
    price: '$25',
    features: ['Exterior wash', 'Tire cleaning', 'Hand dry', 'Window cleaning']
  },
  {
    name: 'Premium Detail',
    price: '$50',
    features: ['Everything in Basic', 'Interior vacuum', 'Dashboard polish', 'Seat wipe-down', 'Engine bay wipe'],
    popular: true
  },
  {
    name: 'Showroom Shine',
    price: '$100',
    features: ['Everything in Premium', 'Full interior shampoo', 'Carpet deep clean', 'Wax protection', 'Tire shine']
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            Quality service at fair prices. No hidden fees.
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl ${pkg.popular
                ? 'bg-primary text-white transform scale-105'
                : 'bg-white text-foreground'
                } shadow-lg`}
            >
              {pkg.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="text-5xl font-bold mb-6">{pkg.price}</div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className={`w-5 h-5 ${pkg.popular ? 'text-white' : 'text-primary'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton>
                <a
                  href="#contact"
                  className={`block text-center w-full py-3 rounded-lg font-semibold ${pkg.popular
                    ? 'bg-white text-primary hover:bg-muted'
                    : 'bg-primary text-white hover:bg-accent'
                    } transition-colors`}
                >
                  Book Now
                </a>
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}