'use client'

import { useState } from 'react'
import { ContentPreviewCard } from './ContentPreviewCard'
import { ContentModal } from './ContentModal'
import { Linkedin, Twitter, FileText } from 'lucide-react'

interface JobContentProps {
  linkedInPost: string
  twitterThread: string
  blogPost: string
}

type Platform = 'linkedin' | 'twitter' | 'blog' | null

export const JobContent = ({ linkedInPost, twitterThread, blogPost }: JobContentProps) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(null)

  const platforms = [
    {
      id: 'linkedin' as const,
      name: 'LinkedIn',
      icon: <Linkedin className="w-6 h-6" />,
      content: linkedInPost,
    },
    {
      id: 'twitter' as const,
      name: 'Twitter',
      icon: <Twitter className="w-6 h-6" />,
      content: twitterThread,
    },
    {
      id: 'blog' as const,
      name: 'Blog',
      icon: <FileText className="w-6 h-6" />,
      content: blogPost,
    }
  ]

  const selectedPlatformData = platforms.find(p => p.id === selectedPlatform)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platforms.map((platform) => (
          <ContentPreviewCard
            key={platform.id}
            platform={platform.name}
            icon={platform.icon}
            onClick={() => setSelectedPlatform(platform.id)}
          />
        ))}
      </div>

      {selectedPlatform && selectedPlatformData && (
        <ContentModal
          isOpen={!!selectedPlatform}
          onClose={() => setSelectedPlatform(null)}
          platform={selectedPlatformData.name}
          icon={selectedPlatformData.icon}
          content={selectedPlatformData.content}
        />
      )}
    </>
  )
}
