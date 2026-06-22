'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import Image from 'next/image'
import { Shield, Clock, Check } from 'lucide-react'

export function SignatureService() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-6">
                Signature: Ceramic Coating
              </SplitReveal>
              <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted mb-8">
                Our premium ceramic coating creates a protective barrier that lasts up to 3 years. 
                Say goodbye to constant waxing and hello to eternal shine with hydrophobic protection 
                that repels dirt, water, and UV rays.
              </SplitReveal>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">3-year protection guarantee</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Hydrophobic water beading</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Gloss retention & UV protection</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-primary" />
                  <span className="text-foreground font-medium">Scratch & swirl resistance</span>
                </li>
              </ul>

              <div className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-semibold">
                <Clock className="w-5 h-5 mr-2" />
                Book in 30 minutes
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl transform rotate-3" />
              <div className="relative bg-white p-6 rounded-3xl shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
                  alt="Car with ceramic coating shine"
                  width={600}
                  height={400}
                  className="rounded-2xl object-cover w-full"
                />
                <div className="absolute top-4 right-4 bg-primary text-white p-3 rounded-full">
                  <Shield className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}