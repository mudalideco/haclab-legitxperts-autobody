'use client'

import { useState } from 'react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { Send, User, Phone, Car, Calendar } from 'lucide-react'

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: '',
    preferredTime: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission would go here
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <SplitReveal as="h2" className="text-4xl md:text-5xl font-bold mb-4">
              Book Your Service Today
            </SplitReveal>
            <SplitReveal as="p" type="words" stagger={0.02} duration={0.5} className="text-lg text-muted">
              Fill out the form below and we&apos;ll contact you to confirm your appointment
            </SplitReveal>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="+256 XXX XXX XXX"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Car Model</label>
                <div className="relative">
                  <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="text"
                    required
                    value={formData.carModel}
                    onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g., Toyota Harrier"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Preferred Time</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                  >
                    <option value="">Select service</option>
                    <option value="basic-wash">Basic Wash ($25)</option>
                    <option value="premium-detail">Premium Detail ($50)</option>
                    <option value="showroom-shine">Showroom Shine ($100)</option>
                    <option value="ceramic-coating">Ceramic Coating ($150)</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Service Type</label>
              <select
                required
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
              >
                <option value="">Select service</option>
                <option value="basic-wash">Basic Wash ($25)</option>
                <option value="premium-detail">Premium Detail ($50)</option>
                <option value="showroom-shine">Showroom Shine ($100)</option>
                <option value="ceramic-coating">Ceramic Coating ($150)</option>
                <option value="interior-deep-clean">Interior Deep Clean ($60)</option>
              </select>
            </div>

            <MagneticButton>
              <button
                type="submit"
                disabled={submitted}
                className="w-full inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-accent transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5 mr-2" />
                {submitted ? 'Request Sent!' : 'Book My Service'}
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  )
}