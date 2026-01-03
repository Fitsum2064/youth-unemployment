'use client'

import { useState } from 'react'
import { Briefcase, MapPin, Users, Star, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function InteractiveHeroCards() {
  const [applied, setApplied] = useState<string[]>([])

  const handleQuickApply = (id: string) => {
    if (!applied.includes(id)) {
      setApplied([...applied, id])
    }
  }

  const cards = [
    {
      id: 'job-1',
      title: 'Weekend Barista Helper',
      location: 'Bole',
      pay: '180 ETB/hr',
      icon: Briefcase,
      iconColor: 'text-primary-600',
      bgColor: 'bg-primary-100',
      className: 'animate-slide-in-left stagger-1',
    },
    {
      id: 'job-4',
      title: 'Event Setup Crew',
      location: 'Arada',
      pay: '1500 ETB/day',
      icon: Users,
      iconColor: 'text-accent-600',
      bgColor: 'bg-accent-100',
      className: 'ml-8 animate-slide-in-left stagger-2',
    },
    {
      id: 'job-2',
      title: 'Pet Store Assistant',
      location: 'Kirkos',
      pay: '150 ETB/hr',
      icon: Star,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100',
      className: 'animate-slide-in-left stagger-3',
    },
  ]

  return (
    <div className="relative space-y-4">
      {cards.map((card) => {
        const isApplied = applied.includes(card.id)
        
        return (
          <div
            key={card.id}
            onClick={() => handleQuickApply(card.id)}
            className={cn(
              "card p-5 cursor-pointer transform hover:scale-105 transition-all duration-300 group relative overflow-hidden",
              card.className,
              isApplied ? "border-green-500 bg-green-50" : "hover:border-primary-500"
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors", card.bgColor)}>
                <card.icon className={cn("w-6 h-6", card.iconColor)} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {card.location} • {card.pay}
                </p>
              </div>
              
              <div className="flex-shrink-0 self-center">
                {isApplied ? (
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-scale-in">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                ) : (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                    Apply
                  </div>
                )}
              </div>
            </div>
            
            {/* Background progress bar for "applied" state */}
            {isApplied && (
              <div className="absolute bottom-0 left-0 h-1 bg-green-500 animate-width-full" />
            )}
          </div>
        )
      })}
    </div>
  )
}

