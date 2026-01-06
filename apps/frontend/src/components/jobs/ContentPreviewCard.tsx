'use client'

import { useState } from 'react'
import { Card, CardContent } from '@repo/ui/components/ui/card'
import { ArrowRight } from 'lucide-react'

interface ContentPreviewCardProps {
  platform: string
  icon: React.ReactNode
  onClick: () => void
}

export const ContentPreviewCard = ({
  platform,
  icon,
  onClick
}: ContentPreviewCardProps) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-zinc-900/20 hover:-translate-y-1 bg-white/95 backdrop-blur-sm border-stone-200/80 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <CardContent className="p-8 relative">
        
        {/* Subtle background on hover */}
        <div className="absolute inset-0 bg-linear-to-br from-neutral-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative flex items-center gap-6">
          {/* Icon */}
          <div className="shrink-0">
            <div className="p-4 rounded-full bg-neutral-900 shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:shadow-neutral-900/30 group-hover:scale-110">
              <div className="text-white">
                {icon}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="grow">
            <h3 className="text-xl font-semibold text-neutral-900 tracking-tight mb-1">
              {platform}
            </h3>
            <p className="text-sm text-neutral-500">
              AI-generated • Ready to use
            </p>
          </div>

          {/* Hover Arrow */}
          <div className={`shrink-0 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
          }`}>
            <ArrowRight className="h-5 w-5 text-neutral-900" />
          </div>
        </div>

        {/* Subtle decorative line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.75 bg-neutral-900 group-hover:w-20 transition-all duration-300" />
      </CardContent>
    </Card>
  )
}
