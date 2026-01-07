'use client'

import { useState } from 'react'
import { Card, CardContent } from '@repo/ui/components/ui/card'
import { ChevronDown } from 'lucide-react'

interface FAQ {
  question: string
  answer: string
}

export const PricingFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FAQ[] = [
    {
      question: 'What counts as a video upload?',
      answer: 'Each video you upload to generate content counts as one request. The AI processes your video and creates LinkedIn posts, Twitter threads, and blog articles from it.'
    },
    {
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will apply at the start of your next billing cycle.'
    },
    {
      question: 'What happens if I exceed my daily limit?',
      answer: 'If you reach your daily limit, you can either wait until the next day or upgrade to a higher plan for immediate access to more uploads.'
    },
    {
      question: 'Is there a refund policy?',
      answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact support for a full refund within 14 days of your purchase.'
    },
    {
      question: 'Do unused uploads roll over?',
      answer: 'Daily upload limits reset every 24 hours and do not carry over to the next day. This ensures consistent access to our AI generation service.'
    }
  ]

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10 space-y-3">
        <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="flex justify-center">
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
        </div>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <Card 
            key={index}
            className="bg-white/95 backdrop-blur-sm border-stone-200/80 overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-zinc-900/10"
          >
            <CardContent className="p-0">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 flex items-center justify-between gap-4 transition-colors hover:bg-neutral-50/50"
              >
                <span className="text-lg font-semibold text-neutral-900 tracking-tight">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`h-5 w-5 text-neutral-600 shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-neutral-700 leading-relaxed border-t border-stone-200/60 pt-4">
                  {faq.answer}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
