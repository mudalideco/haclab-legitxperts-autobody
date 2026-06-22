'use client'

import { useState } from 'react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Do I need to book an appointment?',
    answer: 'Walk-ins are welcome! However, for ceramic coating and premium detailing services, we recommend booking ahead to ensure availability.'
  },
  {
    question: 'How long does a full detailing take?',
    answer: 'Our Premium Detail service takes approximately 1.5-2 hours. The Showroom Shine package may take 2-3 hours for complete perfection.'
  },
  {
    question: 'What products do you use?',
    answer: 'We use only premium, eco-friendly cleaning products from trusted brands. All our products are safe for your vehicle\'s paint and interior.'
  },
  {
    question: 'Do you offer mobile services?',
    answer: 'Currently we operate from our location in Kyanja. We plan to introduce mobile services soon for customer convenience.'
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </SplitReveal>
          <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
            Answers to common questions about our services
          </SplitReveal>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left bg-muted hover:bg-primary/5 transition-colors"
              >
                <span className="font-semibold text-foreground">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-primary" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-primary" />
                )}
              </button>
              {openIndex === index && (
                <div className="p-6 bg-white">
                  <p className="text-muted leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}