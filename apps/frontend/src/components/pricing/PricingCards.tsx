'use client'

import { useState } from 'react'
import { Card, CardContent } from '@repo/ui/components/ui/card'
import { Button } from '@repo/ui/components/ui/button'
import { Check, Sparkles } from 'lucide-react'
import Link from 'next/link'

interface PricingTier {
  name: string
  price: number
  period: string
  requests: number
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

export const PricingCards = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const tiers: PricingTier[] = [
    {
      name: 'Free',
      price: 0,
      period: 'forever',
      requests: 3,
      description: 'Perfect for trying out Content Forge',
      features: [
        '3 video uploads per day',
        'AI-generated LinkedIn posts',
        'AI-generated Twitter threads',
        'AI-generated blog articles',
        'Basic support'
      ],
      cta: 'Start Free'
    },
    {
      name: 'Creator',
      price: 15,
      period: 'month',
      requests: 50,
      description: 'For consistent content creators',
      features: [
        '50 video uploads per day',
        'AI-generated LinkedIn posts',
        'AI-generated Twitter threads',
        'AI-generated blog articles',
        'Priority support',
        'Advanced customization'
      ],
      cta: 'Get Started',
      popular: true
    },
    {
      name: 'Professional',
      price: 50,
      period: 'month',
      requests: 500,
      description: 'For teams and agencies',
      features: [
        '500 video uploads per day',
        'AI-generated LinkedIn posts',
        'AI-generated Twitter threads',
        'AI-generated blog articles',
        'Priority support',
        'Advanced customization',
        'API access',
        'Team collaboration'
      ],
      cta: 'Get Started'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
      {tiers.map((tier, index) => (
        <div
          key={tier.name}
          className="relative"
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Popular Badge */}
          {tier.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="px-4 py-1.5 bg-neutral-900 text-white text-xs font-medium rounded-full shadow-lg flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" />
                Most Popular
              </div>
            </div>
          )}

          <Card 
            className={`relative overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-sm ${
              tier.popular 
                ? 'border-neutral-900 border-2 shadow-2xl shadow-neutral-900/20' 
                : 'border-stone-200/80 hover:border-neutral-300'
            } ${
              hoveredCard === index && !tier.popular 
                ? 'shadow-xl shadow-zinc-900/10 -translate-y-1' 
                : tier.popular 
                  ? 'scale-105' 
                  : ''
            }`}
          >
            <CardContent className="p-8 space-y-6">
              
              {/* Header */}
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight">
                  {tier.name}
                </h3>
                <p className="text-sm text-neutral-600">
                  {tier.description}
                </p>
              </div>

              {/* Price */}
              <div className="py-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-neutral-900">
                    ${tier.price}
                  </span>
                  <span className="text-neutral-600">/{tier.period}</span>
                </div>
                <p className="text-sm text-neutral-500 mt-2">
                  {tier.requests} videos per day
                </p>
              </div>

              {/* CTA Button */}
              <Link href="/auth/signup" className="block">
                <Button 
                  className={`w-full h-11 font-medium transition-all duration-200 ${
                    tier.popular
                      ? 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-lg shadow-neutral-900/25 hover:shadow-xl hover:shadow-neutral-900/35'
                      : 'bg-white hover:bg-neutral-50 text-neutral-900 border-2 border-neutral-900 hover:border-neutral-800'
                  }`}
                >
                  {tier.cta}
                </Button>
              </Link>

              {/* Divider */}
              <div className="pt-2 border-t border-stone-200" />

              {/* Features */}
              <div className="space-y-3">
                {tier.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-neutral-700 shrink-0 mt-0.5" />
                    <span className="text-sm text-neutral-700 leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
