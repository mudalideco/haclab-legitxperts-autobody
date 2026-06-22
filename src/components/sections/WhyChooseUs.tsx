'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Award, Clock, Shield, Heart } from 'lucide-react'

const reasons = [
  {
    icon: <Award className="w-12 h-12" />,
    title: 'Expert Mechanics',
    description: 'Skilled professionals with years of experience in auto detailing'
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: 'Quality Products',
    description: 'We use only premium, eco-friendly cleaning products'
  },
  {
    icon: <Clock className="w-12 h-12" />,
    title: 'Quick Turnaround',
    description: 'Most services completed within 2 hours'
  },
  {
    icon: <Heart className="w-12 h-12" />,
    title: 'Honest Pricing',
    description: 'Transparent, fair prices with no hidden costs'
  }
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose LegitXperts?
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            Trusted by hundreds of satisfied customers in Kampala
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center p-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 text-primary rounded-2xl mb-6">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{reason.title}</h3>
              <p className="text-muted">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}