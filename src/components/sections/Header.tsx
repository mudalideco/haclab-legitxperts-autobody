'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="font-bold text-xl text-foreground">LegitXperts</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-muted hover:text-primary transition-colors">Services</Link>
            <Link href="#gallery" className="text-muted hover:text-primary transition-colors">Gallery</Link>
            <Link href="#pricing" className="text-muted hover:text-primary transition-colors">Pricing</Link>
            <Link href="#testimonials" className="text-muted hover:text-primary transition-colors">Reviews</Link>
            <Link href="#contact" className="text-muted hover:text-primary transition-colors">Contact</Link>
          </nav>

          <div className="hidden md:block">
            <MagneticButton>
              <a
                href="tel:+256700896766"
                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </MagneticButton>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col space-y-4 p-4">
            <Link href="#services" className="text-muted hover:text-primary" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link href="#gallery" className="text-muted hover:text-primary" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
            <Link href="#pricing" className="text-muted hover:text-primary" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
            <Link href="#testimonials" className="text-muted hover:text-primary" onClick={() => setIsMenuOpen(false)}>Reviews</Link>
            <Link href="#contact" className="text-muted hover:text-primary" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <a href="tel:+256700896766" className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg font-medium w-fit">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}