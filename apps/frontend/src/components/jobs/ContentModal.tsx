'use client'

import { useState, useEffect } from 'react'
import { X, Copy, Check, Download } from 'lucide-react'
import { Button } from '@repo/ui/components/ui/button'
import ReactMarkdown from 'react-markdown'
import { bodoni } from '@/app/fonts/fonts'

interface ContentModalProps {
  isOpen: boolean
  onClose: () => void
  platform: string
  icon: React.ReactNode
  content: string
}

export const ContentModal = ({
  isOpen,
  onClose,
  platform,
  icon,
  content
}: ContentModalProps) => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }
    
    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${platform.toLowerCase()}-post.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200 ${bodoni.className}`}
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl h-[95vh] sm:max-h-[90vh] bg-white rounded-lg shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex-shrink-0 sticky top-0 z-10 flex items-center justify-between p-4 sm:p-6 bg-white border-b border-stone-200 shadow-sm">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 mr-2">
            <div className="p-2 rounded-full bg-neutral-900 flex-shrink-0">
              <div className="text-white scale-75">
                {icon}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 tracking-tight truncate">{platform}</h2>
              <p className="text-xs text-neutral-500 hidden sm:block">Generated content</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {/* Copy Button */}
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="flex h-9 px-2 sm:px-4 text-xs border-stone-300/80 hover:bg-neutral-50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="ml-1.5 hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="ml-1.5 hidden sm:inline">Copy</span>
                </>
              )}
            </Button>
            
            {/* Download Button */}
            <Button
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="flex h-9 px-2 sm:px-4 text-xs border-stone-300/80 hover:bg-neutral-50 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="ml-1.5 hidden sm:inline">Save</span>
            </Button>

            {/* Separator - hidden on mobile */}
            <div className="w-px h-6 bg-stone-200 mx-1 sm:mx-2 hidden sm:block" />

            {/* Close Button */}
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 hover:bg-neutral-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-gradient-to-br from-stone-50/50 to-neutral-50/50">
          <div className="bg-white p-4 sm:p-8 rounded-lg border border-stone-200/60 shadow-inner">
            <div className="prose prose-sm max-w-none prose-neutral">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-neutral-900" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-lg sm:text-xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-3 text-neutral-800" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-base sm:text-lg font-semibold mt-3 sm:mt-4 mb-2 text-neutral-800" {...props} />,
                  p: ({node, ...props}) => <p className="mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base text-neutral-700 whitespace-pre-wrap" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-4 sm:pl-5 mb-3 sm:mb-4 space-y-1 sm:space-y-2" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-4 sm:pl-5 mb-3 sm:mb-4 space-y-1 sm:space-y-2" {...props} />,
                  li: ({node, ...props}) => <li className="text-sm sm:text-base text-neutral-700" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-semibold text-neutral-900" {...props} />,
                  em: ({node, ...props}) => <em className="italic text-neutral-700" {...props} />,
                  code: ({node, ...props}) => <code className="bg-neutral-100 px-1.5 sm:px-2 py-0.5 rounded text-xs sm:text-sm font-mono text-neutral-800 break-words" {...props} />,
                  blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-neutral-300 pl-3 sm:pl-4 italic text-neutral-600 my-3 sm:my-4 text-sm sm:text-base" {...props} />,
                  a: ({node, ...props}) => <a className="text-neutral-900 underline underline-offset-2 hover:text-neutral-700 transition-colors break-words" {...props} />,
                  hr: ({node, ...props}) => <hr className="my-4 sm:my-6 border-neutral-200" {...props} />,
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
