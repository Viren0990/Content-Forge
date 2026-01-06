import { Clock, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface JobHeaderProps {
  originalName: string
  createdAt: string
}

export const JobHeader = ({ originalName, createdAt }: JobHeaderProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="mb-12 space-y-8">
      {/* Breadcrumb */}
      <div className="flex gap-2 text-sm text-neutral-500 items-center justify-center">
        <Link 
          href="/dashboard"
          className="hover:text-neutral-900 transition-colors"
        >
          Dashboard
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-neutral-900">Content</span>
      </div>

      {/* Main Header */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
          {originalName}
        </h1>
        
        <div className="flex justify-center">
          <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
        </div>
        
        <div className="flex items-center justify-center gap-2 text-sm text-neutral-600">
          <Clock className="h-4 w-4" />
          <span>{formatDate(createdAt)}</span>
        </div>
        
        <p className="text-base text-neutral-600 max-w-xl mx-auto pt-2">
          Your AI-generated content is ready. Click any card to view and copy.
        </p>
      </div>
    </div>
  )
}
