'use client'

import { Card, CardContent } from '@repo/ui/components/ui/card'
import { Clock, ArrowRight, Linkedin, Twitter, FileText } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface Job {
  id: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  createdAt: string
  originalName?: string
}

interface JobCardProps {
  job: Job
}

export const JobCard = ({ job }: JobCardProps) => {
  const [isHovered, setIsHovered] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Link href={`/jobs/${job.id}`} className="block">
      <Card 
        className="relative overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-sm border-stone-200/80 cursor-pointer hover:shadow-2xl hover:shadow-zinc-900/20 hover:-translate-y-0.5 group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-4">
          
          {/* Subtle background on hover */}
          <div className="absolute inset-0 bg-linear-to-r from-neutral-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative flex items-center justify-between gap-4">
            
            {/* Left: Content */}
            <div className="flex-1 min-w-0 flex items-center gap-4">
              {/* Title and Meta */}
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-neutral-900 tracking-tight mb-0.5 truncate">
                  {job.originalName || 'Untitled Project'}
                </h3>
                
                <div className="flex items-center gap-1 text-xs text-neutral-500">
                  <Clock className="h-3 w-3" />
                  <span>{formatDate(job.createdAt)}</span>
                </div>
              </div>

              {/* Platform Icons */}
              <div className="flex items-center gap-1.5">
                <div className="p-1 rounded bg-neutral-100 group-hover:bg-neutral-200 transition-colors">
                  <Linkedin className="h-3 w-3 text-neutral-700" />
                </div>
                <div className="p-1 rounded bg-neutral-100 group-hover:bg-neutral-200 transition-colors">
                  <Twitter className="h-3 w-3 text-neutral-700" />
                </div>
                <div className="p-1 rounded bg-neutral-100 group-hover:bg-neutral-200 transition-colors">
                  <FileText className="h-3 w-3 text-neutral-700" />
                </div>
              </div>
            </div>

            {/* Right: Action Arrow */}
            <div className={`shrink-0 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-50 -translate-x-2'
            }`}>
              <div className="p-2 rounded-full bg-neutral-900 group-hover:scale-110 transition-transform duration-300">
                <ArrowRight className="h-3.5 w-3.5 text-white" />
              </div>
            </div>
          </div>

          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-stone-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 group-hover:w-full transition-all duration-500" />
        </CardContent>
      </Card>
    </Link>
  )
}
