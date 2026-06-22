'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MapPin, Clock, Phone } from 'lucide-react'

export function LocationMap() {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
              Find Our Location
            </SplitReveal>
            <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted max-w-2xl mx-auto">
              Conveniently located in Kyanja, opposite NWSC-Kyanja Branch
            </SplitReveal>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Address</h3>
                  <p className="text-muted">Opposite NWSC Kyanja Branch<br />Kisaasi-Kyanja Road, Kampala</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Opening Hours</h3>
                  <p className="text-muted">Monday - Saturday: 7:30 AM - 6:00 PM<br />Sunday: 9:00 AM - 4:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Contact</h3>
                  <p className="text-muted">+256 700 896 766</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-muted rounded-2xl">
                <h4 className="font-bold text-lg mb-2">Areas We Serve</h4>
                <p className="text-muted">
                  Kyanja, Kisaasi, Ntinda, Kololo, Kamwokya, Nakawa, Bugolobi, and surrounding areas in Kampala.
                </p>
              </div>
            </div>

            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyD-3Z3HnJqP7QZ1P7QZ1P7QZ1P7QZ1P7Q&q=Opposite+NWSC+Kyanja+Branch,+Kampala"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="LegitXperts Location Map"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}