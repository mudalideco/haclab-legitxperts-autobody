'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Car, Sparkles, Shield, Zap, Droplets, Brush } from 'lucide-react'

interface Service {
  icon: React.ReactNode
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: <Car className="w-12 h-12" />,
    title: 'Basic Car Wash',
    description: 'Exterior wash with premium soap, tire cleaning, and hand dry'
  },
  {
    icon: <Sparkles className="w-12 h-12" />,
    title: 'Auto Detailing',
    description: 'Complete interior and exterior detailing for showroom perfection'
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: 'Ceramic Coating',
    description: 'Long-lasting paint protection with 3-year durability'
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: 'Body Polishing',
    description: 'Remove scratches and restore your car\'s original shine'
  },
  {
    icon: <Droplets className="w-12 h-12" />,
    title: 'Engine Cleaning',
    description: 'Degrease and steam clean your engine bay safely'
  },
  {
    icon: <Brush className="w-12 h-12" />,
    title: 'Interior Deep Clean',
    description: 'Seat shampooing, dashboard cleaning, and odor removal'
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Our Professional Services
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.03} className="text-lg text-muted max-w-2xl mx-auto">
            From basic washes to complete detailing, we take care of every inch of your vehicle
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-surface border border-border rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}