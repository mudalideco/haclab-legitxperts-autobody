'use client'

import CountUp from 'react-countup'
import { Star, Clock, MapPin, Award } from 'lucide-react'

interface Stat {
  icon: React.ReactNode
  value: number
  suffix?: string
  label: string
}

const stats: Stat[] = [
  { icon: <Award className="w-8 h-8" />, value: 500, suffix: '+', label: 'Cars Washed' },
  { icon: <Star className="w-8 h-8" />, value: 4.3, suffix: '/5', label: 'Star Rating' },
  { icon: <Clock className="w-8 h-8" />, value: 7.5, suffix: ' Years', label: 'Experience' },
  { icon: <MapPin className="w-8 h-8" />, value: 17, suffix: '+', label: 'Google Reviews' },
]

export function StatsBar() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <CountUp end={stat.value} duration={2.5} decimals={stat.suffix === '/5' ? 1 : 0} />
                {stat.suffix && <span className="text-3xl md:text-4xl">{stat.suffix.replace(stat.value.toString(), '')}</span>}
              </div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}