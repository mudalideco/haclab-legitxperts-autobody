'use client'

import { MapPin, Phone, Mail, MessageCircle, Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="font-bold text-2xl">LegitXperts</span>
            </div>
            <p className="text-gray-300 mb-4">
              Professional auto body care and car wash services in Kyanja, Kampala.
            </p>
            <div className="flex space-x-4">
              <a href="tel:+256700896766" className="text-gray-300 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#services" className="hover:text-primary transition-colors">Basic Car Wash</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Auto Detailing</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Ceramic Coating</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Body Polishing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span>Opposite NWSC Kyanja Branch, Kisaasi-Kyanja Rd, Kampala</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+256700896766" className="hover:text-primary transition-colors">+256 700 896 766</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <span>info@legitxperts.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Hours</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Mon - Sat: 7:30 AM - 6:00 PM</li>
              <li>Sunday: 9:00 AM - 4:00 PM</li>
              <li className="text-primary font-medium">Walk-ins Welcome!</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium text-primary"
            >
              Haclab Co Ltd
            </a>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            &copy; {new Date().getFullYear()} LegitXperts Auto Body Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}