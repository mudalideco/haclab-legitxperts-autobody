'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Nakalema',
    rating: 5,
    text: 'Best car wash in Kyanja! My car looks brand new every time. The ceramic coating they did has kept my paint protected for months now.',
    service: 'Ceramic Coating'
  },
  {
    name: 'James Okello',
    rating: 5,
    text: 'Honest mechanics and quality work. They explained everything they were doing and didn\'t charge extra for anything. Highly recommend!',
    service: 'Full Detailing'
  },
  {
    name: 'Grace Mutebi',
    rating: 4,
    text: 'Great service and friendly staff. The interior deep clean removed all the stubborn stains from my car. Will definitely come back.',
    service: 'Interior Cleaning'
  }
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            Real reviews from satisfied customers in Kampala
          </SplitReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
              <div>
                <p className="font-bold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}